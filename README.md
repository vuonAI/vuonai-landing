# VuonAI

Website giới thiệu của VuonAI (Vườn AI), nơi dạy kỹ năng AI cho sinh viên, người đi làm và doanh nghiệp. Địa chỉ chính thức: https://vuonai.com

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
apps/website      Website (SvelteKit 2, Svelte 5, Tailwind CSS 4, chạy tĩnh trên Cloudflare)
apps/dashboard    Màn hình đăng nhập và lớp học, giữ lại làm nguồn cho giai đoạn sau, chưa cài và chưa dựng
packages/ui       Bộ thành phần giao diện dùng chung
packages/utils    Hàm tiện ích dùng chung
```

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

Website dựng lại từ mã nguồn mở của ClassroomIO. Điều khoản sử dụng xem tệp `LICENSE`.
