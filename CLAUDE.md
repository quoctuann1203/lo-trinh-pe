@AGENTS.md

## Changelog cho mọi thay đổi

Mỗi khi làm một tính năng, thêm nội dung, hay sửa lỗi trong repo này, thêm đúng một file changelog trong cùng commit hoặc cùng pull request:

1. Chép `changelog/_mau.md` thành `changelog/YYYY-MM-DD-<ten-ngan>.md`, ngày là hôm làm, tên ngắn chữ thường không dấu, nối bằng gạch.
2. Điền `loai` (`feat`, `fix`, `docs`, `chore`), tiêu đề một dòng, và ba phần `## Đã làm`, `## Vì sao`, `## Cần biết`. Xoá khối chú thích của mẫu.
3. Viết bằng tiếng Việt, câu ngắn, nói điều người đọc thấy được, không kể lể quá trình.
4. Nếu pull request đang mở đã có file changelog của chính nó thì cập nhật file đó thay vì thêm file thứ hai.

Chạy `npm run test:run` trước khi commit: test kiểm định dạng của mọi file changelog, nội dung các tuần và trắc nghiệm.

## Deploy

Merge vào `main` là GitHub Actions tự deploy production lên Vercel (xem `.github/workflows/ci.yml` và mục "Deploy và CI/CD" trong README). Đừng deploy tay bằng `vercel --prod` từ máy, để production luôn khớp với `main`.
