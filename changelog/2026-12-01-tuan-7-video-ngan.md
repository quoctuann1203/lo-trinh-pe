---
ngay: 2026-12-01
loai: feat
---

# Tuần 7 (thiết kế RESTful API) và video giải thích ngắn cho mọi chủ đề

## Đã làm

- Mỗi chủ đề của tuần 1–7 mở đầu bằng video giải thích ngắn, mỗi video tối đa 10 phút. Tutorial dài chuyển xuống mục "Xem thêm, không bắt buộc".
- Video dài chỉ phát đúng đoạn cần xem, cắt theo chương trong mô tả video. Link "Mở trên YouTube" mở đúng giây bắt đầu.
- Trình phát hiện tổng thời lượng ("2 video giải thích, tổng 14 phút"), thời lượng trên từng ảnh thu nhỏ, và nhãn "Giải thích ngắn", "Xem thêm" hoặc "Đoạn 4:01–13:00 của video gốc".
- 10 video ngắn mới thay cho những chủ đề trước đây chỉ có video dài, như join, ràng buộc, migration, generate_series, index.
- Tuần 7: 8 bài về tài nguyên và URL, method và idempotent, status code, lỗi theo RFC 9457, phân trang bằng cursor, lọc và sắp xếp, OpenAPI sinh từ zod, phiên bản API. 40 câu trắc nghiệm, áp vào API của hocphi.
- Test mới: video đầu tiên phải là video giải thích, video giải thích tối đa 10 phút, tổng tối đa 20 phút, đoạn cắt phải khớp với số phút.

## Vì sao

Người học dễ nản khi mở một chủ đề và gặp ngay một tutorial 40 phút tới hơn 4 tiếng. Video ngắn đúng khái niệm giúp hiểu nhanh rồi đọc bài, còn video dài vẫn có cho ai muốn đi sâu.

## Cần biết

- Độ dài, chương và việc cho nhúng của mọi video được lấy từ YouTube ngày 2026-12-01, không ước đoán. Cả 112 video khác nhau đều cho phát trong trang.
- Kiểu `Video` có thêm hai trường bắt buộc là `kind` và `minutes`. Tuần mới phải điền đủ, README có hướng dẫn ở mục "Video".
- Code trong bài tuần 7 chưa chạy trên một repo hocphi thật, khác với tuần 6. Riêng phần `z.toJSONSchema` đã chạy thử với zod 4.6.7, và hành vi 405, OPTIONS của Next.js được kiểm trong mã nguồn Next.js của repo này.
- Lỗi có từ trước, chưa sửa: trên điện thoại, nút "Chủ đề tiếp" trong thanh cuối trang bị bóp còn khoảng 50px, chữ xuống dòng từng từ.
