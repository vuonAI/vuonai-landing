# VuonAI website

Trang giới thiệu của VuonAI: SvelteKit, Tailwind CSS v4, chạy tĩnh trên Cloudflare Workers. Hướng dẫn đầy đủ nằm ở `README.md` tại thư mục gốc.

```bash
pnpm dev     # từ thư mục gốc, mở http://localhost:5174
pnpm build   # dựng bản tĩnh
```

- Nội dung chương trình (hướng học, level, sản phẩm): `src/lib/data/vuonai.ts`.
- Thông tin chưa chốt (học phí, lịch tuyển sinh, email liên hệ, link đơn ứng tuyển): `src/lib/data/site.ts`. Để `null` thì trang hiện "Sẽ công bố".
- Tên miền chính thức: `src/lib/data/site-origin.ts`.
