---
ngay: 2026-12-01
loai: feat
---

# Tuần 6 (file, stream, CLI) và trắc nghiệm ôn tập cho mọi chủ đề

## Đã làm

- Tuần 6, checkpoint CLI Apps: 8 bài về fs và path, stdout/stderr/mã thoát, parseArgs, gh-top gọi GitHub API, test CLI, stream, đọc CSV, và lệnh đối soát sao kê ngân hàng cho hocphi.
- Trắc nghiệm 289 câu cho 48 chủ đề tuần 1–6. Chọn là thấy giải thích, làm lại thì đảo thứ tự đáp án, điểm cao nhất được lưu.
- Trang `/on-tap` trộn câu trắc nghiệm của các tuần đã chọn, có tuỳ chọn ưu tiên chủ đề điểm thấp.
- Điểm trắc nghiệm hiện ở trang tổng quan tuần và mục lục bên trái.

## Vì sao

Người học cần một cách tự kiểm lại kiến thức sau vài ngày, không chỉ đọc lại bài. Tuần 6 tiếp nối lộ trình theo roadmap.sh.

## Cần biết

- Mọi đoạn code tuần 6 đã chạy thử. Lệnh đối soát chạy trên Postgres thật, số đo bộ nhớ trong bài là số đo được.
- Khi chạy thật, lệnh đối soát lộ ra hai lỗi: chạy `--apply` lần hai thì báo nhầm khoản đã ghi là chuyển dư, và `.pipe()` không chuyển lỗi đọc file đi tiếp. Cả hai đã sửa và được đưa vào bài.
- Test trắc nghiệm đòi đáp án đúng không được là câu dài nhất ở quá 40% số câu của một chủ đề.
