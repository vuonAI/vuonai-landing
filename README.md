# VuonAI

Website giới thiệu và phần quản lý khóa học của VuonAI (Vườn AI), nơi dạy kỹ năng AI cho sinh viên, người đi làm và doanh nghiệp. Địa chỉ chính thức: https://vuonai.com

![Ảnh chia sẻ của VuonAI](apps/website/static/og-image.jpg)

## Các trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Trang chủ |
| `/khoa-hoc` | Hai hướng học AI ứng dụng và AI kỹ thuật, workshop ngắn hạn |
| `/lo-trinh` | Lộ trình 15 tháng: bốn level, mỗi level 3 tháng, rồi đợt dự án Kết trái |
| `/hoc-phi` | Cách tính học phí và các chính sách sẽ công bố |
| `/doanh-nghiep` | Đào tạo AI cho doanh nghiệp |
| `/ve-vuonai` | Giới thiệu VuonAI và đội ngũ |
| `/ung-tuyen` | Bốn bước ứng tuyển chương trình Hạt giống vườn AI |

## Chạy trên máy

Cần Node 24.22.1 (xem `.nvmrc`) và pnpm 10.

```bash
pnpm install
pnpm dev      # http://localhost:5174
pnpm build    # dựng bản tĩnh vào apps/website/.svelte-kit/cloudflare
```

## Cấu trúc

```
apps/website      Website giới thiệu (SvelteKit 2, Svelte 5, Tailwind CSS 4, chạy tĩnh)
apps/dashboard    Trang quản lý: đăng nhập, khóa học, người học, chấm bài, chứng chỉ
apps/api          Backend (Hono): tài khoản, khóa học, bài nộp, tệp, email
apps/jobs         Tiến trình chạy nền: gửi email, xử lý tệp
packages/db       Cấu trúc cơ sở dữ liệu PostgreSQL và các migration (Drizzle)
packages/core     Nghiệp vụ dùng chung của backend
packages/ui       Bộ thành phần giao diện dùng chung
packages/utils    Hàm tiện ích dùng chung
docker-compose.yaml  PostgreSQL, Redis và kho tệp để chạy trên máy
```

## Chạy phần quản lý trên máy

Cần Docker. Làm một lần:

```bash
# 1. Tạo tệp môi trường (xem các biến trong apps/api/.env.example và apps/dashboard/.env.example)
#    PRIVATE_SERVER_KEY ở apps/api/.env và apps/dashboard/.env phải giống nhau.
ln -s ../api/.env apps/jobs/.env
cp packages/db/.env.example packages/db/.env   # sửa DATABASE_URL cho khớp apps/api/.env

# 2. Bật PostgreSQL và Redis, dựng các gói dùng chung, tạo bảng và dữ liệu mẫu
pnpm platform:infra
pnpm platform:build
pnpm --filter @cio/db db:setup

# 3. Tạo tổ chức VuonAI kèm tài khoản quản trị, rồi nạp khung chương trình
ADMIN_PASSWORD=<mật khẩu> pnpm --filter @cio/db db:create-org "VuonAI" <email> ENTERPRISE vuonai
pnpm --filter @cio/api seed:vuonai
```

`seed:vuonai` tạo hai lộ trình học tập (AI ứng dụng, AI kỹ thuật), một khóa cho mỗi level của từng hướng, khóa Kết trái, và mỗi chủ đề là một bài học. Dữ liệu lấy từ `apps/website/src/lib/data/vuonai.ts` nên khớp với website. Tất cả ở trạng thái nháp, nội dung bài học để trống. Chạy lại không tạo trùng.

Mỗi lần làm việc, chạy lần lượt (đợi lệnh đầu lên xong rồi mới chạy lệnh sau):

```bash
pnpm api:dev          # http://localhost:3002
pnpm dashboard:dev    # http://localhost:5175
```

Giao diện mặc định là tiếng Việt; bản dịch nằm ở `apps/dashboard/src/lib/utils/translations/vi.json`. Màu thương hiệu đặt ở đầu `apps/dashboard/src/app.css`, logo ở `apps/dashboard/static/logo-*.png`.

Muốn xem dữ liệu mẫu của bản gốc (khóa học và học viên giả để thử tính năng), chạy `pnpm --filter @cio/db db:setup:seed` trên một cơ sở dữ liệu riêng; tài khoản khi đó là `admin@test.com` / `123456`.

## Sửa nội dung ở đâu

Phần lớn chữ trên trang nằm trong các tệp dữ liệu của `apps/website/src/lib/data`:

| Tệp | Nội dung |
| --- | --- |
| `vuonai.ts` | Hai hướng học, từng level, chủ đề và sản phẩm cuối level, ba chương trình |
| `tuition.ts` | Bảng học phí, bảng so sánh, chính sách, câu hỏi thường gặp |
| `use-cases.ts` | Trang Lộ trình và trang Doanh nghiệp |
| `site.ts` | Tiêu đề và mô tả của từng trang, cùng các thông tin chưa chốt |
| `site-origin.ts` | Tên miền chính thức, dùng cho canonical, sitemap và ảnh chia sẻ |

Chữ của trang chủ, trang Khóa học và trang Về VuonAI nằm ngay trong tệp `+page.svelte` của từng trang ở `apps/website/src/routes`.

### Thông tin chưa chốt

Học phí, lịch tuyển sinh, link đơn ứng tuyển và email liên hệ đang để `null` trong `site.ts`. Khi còn `null`, trang hiện "Sẽ công bố". Bốn ảnh chân dung ở mục Đội ngũ là ảnh minh họa tạm, cần thay bằng ảnh thật.

## Giao diện

Mỗi trang dùng một bộ CSS và JavaScript tĩnh trong `apps/website/static/home`. Tệp `apps/website/src/lib/utils/page-stylesheets.ts` quyết định trang nào nạp CSS nào. Các tệp JavaScript tìm phần tử theo tên class, id và thuộc tính `data-*`, nên khi sửa nội dung hãy giữ nguyên các tên đó.

## Ảnh và logo

- Ảnh minh họa có người: khai báo trong `apps/website/scripts/image-manifest.json`, sinh bằng `node apps/website/scripts/generate-images.mjs` (cần Codex CLI).
- Logo: `apps/website/src/lib/components/logo-mark.svelte`, cùng các bản tĩnh trong `apps/website/static/vuonai` và `apps/website/static/favicon.svg`.
- Sau khi đổi logo hoặc tiêu đề trang chủ, chạy `node apps/website/scripts/build-brand-assets.mjs` để dựng lại `favicon.ico`, icon ứng dụng và ảnh chia sẻ `og-image.jpg`. Script cần Chromium của Playwright; nếu máy chưa có thì trỏ biến `CHROME_PATH` tới một bản Chrome.

## SEO

- Thẻ tiêu đề, mô tả, canonical, Open Graph: `apps/website/src/routes/+layout.ts` và `site.ts`.
- `/sitemap.xml`, `/sitemap.md`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`: sinh lúc dựng từ dữ liệu trang, mã nguồn ở `apps/website/src/lib/server/site-resources.ts`.
- Dữ liệu cấu trúc (tổ chức giáo dục, đường dẫn trang, câu hỏi thường gặp, khóa học) được chèn trong `+layout.svelte`, `faq-section.svelte` và trang Khóa học.

## Đưa lên mạng

Bản dựng là trang tĩnh, chạy được trên Vercel hoặc Cloudflare. Tệp `apps/website/svelte.config.js` tự chọn bộ chuyển đổi: trên Vercel dùng `adapter-vercel`, còn lại dùng `adapter-cloudflare`.

### Vercel

Nhập repo vào Vercel là đủ. Tệp `vercel.json` ở thư mục gốc khai báo một dịch vụ duy nhất tên `website`, lấy mã ở `apps/website` và nhận mọi đường dẫn. `apps/dashboard` và `packages/ui` không được đưa lên: dashboard cần phần máy chủ chưa có, còn `packages/ui` là thư viện dùng chung.

### Cloudflare

```bash
pnpm build
pnpm --filter @cio/website exec wrangler deploy
```

Cấu hình nằm ở `apps/website/wrangler.jsonc`, tiêu đề HTTP ở `apps/website/_headers`.

## Nguồn gốc mã

Website và phần quản lý dựng lại từ mã nguồn mở của ClassroomIO. Điều khoản sử dụng xem tệp `LICENSE`.
