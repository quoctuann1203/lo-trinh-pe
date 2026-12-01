---
ngay: 2026-12-01
loai: chore
---

# CI/CD với GitHub Actions, tự deploy lên Vercel khi merge vào main, và quy ước changelog

## Đã làm

- `.github/workflows/ci.yml`: mỗi pull request chạy lint, typecheck, test và build. Merge vào `main` thì chạy lại các bước đó, xanh mới deploy production lên Vercel. Chạy tay được từ tab Actions để deploy lại.
- `vercel.json` tắt việc Vercel tự deploy nhánh `main` qua Git, để production chỉ đi qua CI. Các nhánh khác vẫn có bản preview nếu repo đã nối với Vercel.
- Thư mục `changelog/`: mỗi thay đổi một file, theo mẫu `changelog/_mau.md`. CI báo đỏ nếu pull request không thêm file nào, trừ khi gắn nhãn `skip-changelog`. Test kiểm định dạng mọi file.
- Mẫu pull request có ô nhắc changelog. `CLAUDE.md` ghi quy tắc để các phiên Claude sau tự viết changelog.

## Vì sao

Để `main` luôn là bản đang chạy trên mạng mà không phải deploy tay, chỉ code qua được test mới lên production, và có lịch sử dễ đọc về những gì đã làm và vì sao.

## Cần biết

- Phải tự làm một lần: tạo project trên Vercel và đặt ba secret `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` cho repo trên GitHub. Xem mục "Deploy" trong README. Chưa đặt thì job deploy báo đỏ, kèm tên secret còn thiếu.
- Muốn bắt buộc CI xanh mới được merge: bật branch protection cho `main` trên GitHub, đánh dấu hai check "Lint, typecheck, test, build" và "Có file changelog mới" là bắt buộc.
- Vercel CLI được ghim ở bản 65.16.0. Muốn nâng thì đổi biến `VERCEL_CLI` trong workflow.
