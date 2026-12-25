# Hướng dẫn cho agent

Repo này là website giới thiệu của VuonAI, nằm ở `apps/website`. Đọc `README.md` trước để biết cấu trúc và nơi sửa nội dung.

## Quy tắc làm việc

- Giữ nguyên thiết kế và animation có sẵn của từng trang. Chỉ đổi chữ, màu và ảnh, trừ khi được yêu cầu thiết kế mới.
- Giữ nguyên tên class, id và thuộc tính `data-*` trong các trang, vì JavaScript trong `apps/website/static/home` dựa vào chúng.
- Chữ trên trang viết bằng tiếng Việt, câu ngắn, độ dài gần với chuỗi gốc để nhãn và tiêu đề không rớt dòng.
- Không tự đặt ra học phí, lịch, tên người, liên hệ hay lời chứng thực. Thông tin chưa có để `null` trong `apps/website/src/lib/data/site.ts`.
- Ảnh có người phải là người Việt, sinh bằng `apps/website/scripts/generate-images.mjs`.
- Sau mỗi thay đổi giao diện, chạy trang và xem ảnh chụp thật ở 1440px và 390px trước khi báo xong.

## Lệnh

```bash
pnpm dev      # http://localhost:5174
pnpm build    # phải chạy qua trước khi commit
```

## Commit

- Thông điệp commit theo Conventional Commits.
- Không thêm dòng ghi công cho công cụ AI vào commit.
