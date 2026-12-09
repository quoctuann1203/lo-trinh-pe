# Lộ trình Full Stack Developer

Web app học theo lộ trình 52 tuần để trở thành full-stack developer, bám theo [roadmap Full Stack của roadmap.sh](https://roadmap.sh/full-stack). Năm giai đoạn: backend với Node.js và PostgreSQL (Node.js, PostgreSQL, RESTful API, JWT, Redis), nền tảng web (HTML, CSS, JavaScript, npm, Git, GitHub), React và Tailwind cùng một ứng dụng hoàn chỉnh, DevOps (Linux, AWS, Monit, GitHub Actions, Ansible, Terraform), và ôn tập đi làm. Các checkpoint dự án của roadmap.sh được gắn nhãn trên từng tuần. Lộ trình gắn công cụ thu học phí cho giáo viên làm dự án hoàn chỉnh, và có thêm vài tuần về sản phẩm (người dùng thật, analytics, phỏng vấn người dùng). Trang `/ban-do` là bản đồ kiểu roadmap.sh: mỗi chủ đề có mô tả, link học lấy từ roadmap.sh và ô để đánh dấu đã xong. Trang chủ là bản đồ lộ trình 52 tuần; hiện đã soạn tuần 1 tới 7. Mỗi tuần có kế hoạch bốn buổi và 8 chủ đề. Mỗi chủ đề mở đầu bằng một vài video giải thích ngắn, mỗi video tối đa 10 phút, phát ngay trong trang (video dài chỉ phát đúng đoạn cần xem, tutorial trọn bộ để ở mục xem thêm), phần giải thích từ gốc, các lỗi hay nhầm, câu hỏi phỏng vấn kèm cách trả lời, và một bộ trắc nghiệm ôn tập có giải thích từng câu. Trang `/on-tap` trộn câu trắc nghiệm của nhiều tuần để ôn lại, ưu tiên được chủ đề còn điểm thấp.

## Chạy trên máy

Cần Node.js 22.12 trở lên (nên dùng 24 LTS).

```bash
npm install
npm run dev          # http://localhost:3000
```

## Các lệnh

| Lệnh | Làm gì |
| --- | --- |
| `npm run dev` | Chạy chế độ phát triển |
| `npm run build` | Build bản production, tạo sẵn mọi trang tĩnh |
| `npm start` | Chạy bản đã build |
| `npm test` | Vitest ở chế độ theo dõi |
| `npm run test:run` | Chạy test một lần |
| `npm run typecheck` | Sinh kiểu route của Next.js rồi kiểm tra TypeScript |
| `npm run lint` | ESLint |

## Deploy và CI/CD

GitHub Actions (`.github/workflows/ci.yml`) làm hai việc:

| Khi nào | Làm gì |
| --- | --- |
| Mở hoặc cập nhật pull request vào `main` | Lint, typecheck, test, build. Kiểm PR có thêm file trong `changelog/` |
| Merge (push) vào `main` | Chạy lại các kiểm tra trên, xanh thì deploy production lên Vercel |
| Bấm "Run workflow" ở tab Actions | Deploy lại bản đang ở `main` |

`vercel.json` tắt việc Vercel tự deploy nhánh `main`, nên production chỉ lên khi CI xanh. Các nhánh khác vẫn có bản preview nếu repo đã nối với Vercel.

### Thiết lập một lần

1. Tạo project trên Vercel và nối nó với thư mục này. Lệnh tạo file `.vercel/project.json` chứa `orgId` và `projectId`, hoặc `.vercel/repo.json` chứa `orgId` và `id` nếu project đã nối với repo GitHub từ trước. Thư mục `.vercel` đã nằm trong `.gitignore`.

   ```bash
   npx vercel@65.16.0 link
   ```

2. Tạo token ở [vercel.com/account/tokens](https://vercel.com/account/tokens).
3. Trên GitHub, vào Settings → Secrets and variables → Actions, thêm ba secret: `VERCEL_TOKEN` (token vừa tạo), `VERCEL_ORG_ID` và `VERCEL_PROJECT_ID` (lấy từ file ở bước 1).
4. Nên bật branch protection cho `main` (Settings → Branches), đánh dấu hai check "Lint, typecheck, test, build" và "Có file changelog mới" là bắt buộc, để không ai merge được khi CI đỏ.

Gói Hobby miễn phí của Vercel chỉ dành cho dự án cá nhân, phi thương mại. Trang học của riêng bạn thuộc loại này.

## Changelog

Mỗi tính năng hay sửa lỗi có một file riêng trong `changelog/`, tên `YYYY-MM-DD-<ten-ngan>.md`, chép từ `changelog/_mau.md`. Mỗi thay đổi một file chứ không chung một `CHANGELOG.md`, để hai nhánh làm song song không xung đột khi merge.

| Phần | Viết gì |
| --- | --- |
| `ngay`, `loai` | Ngày và loại: `feat`, `fix`, `docs`, `chore` |
| `# Tiêu đề` | Một dòng nói thay đổi làm gì |
| `## Đã làm` | Gạch đầu dòng từng thay đổi |
| `## Vì sao` | Vấn đề gì, ai cần |
| `## Cần biết` | Việc phải làm tay, giới hạn, việc để sau |

CI báo đỏ nếu pull request không thêm file changelog nào. Thay đổi quá nhỏ để ghi (sửa lỗi chính tả, nâng phiên bản gói) thì gắn nhãn `skip-changelog` cho PR. `npm run test:run` kiểm định dạng của mọi file trong thư mục.

## Cấu trúc

```
.github/
  workflows/ci.yml                 ← CI cho pull request, deploy Vercel khi merge vào main
  pull_request_template.md         ← mẫu PR, có ô nhắc changelog
changelog/
  _mau.md                          ← mẫu một file changelog
  YYYY-MM-DD-<ten-ngan>.md         ← mỗi tính năng hay sửa lỗi một file
vercel.json                        ← tắt Vercel tự deploy main, để production đi qua CI
src/
  app/
    page.tsx                       ← trang chủ: bản đồ lộ trình 52 tuần
    ban-do/page.tsx                ← bản đồ Full Stack: chủ đề roadmap.sh, link học, đánh dấu đã xong
    on-tap/page.tsx                ← ôn tập: trộn câu trắc nghiệm của các tuần đã chọn
    tuan/[week]/page.tsx           ← tổng quan tuần: mục tiêu, bốn buổi
    tuan/[week]/[topic]/page.tsx   ← trang một chủ đề
    khoi-dong/[week]/…             ← giai đoạn 0 (K1–K3), cùng giao diện với tuần chính
  components/
    VideoPlayer.tsx                ← trình phát YouTube: video ngắn trước, phát theo đoạn, chỉ tải khi bấm phát
    UnitPages.tsx                  ← khung, tổng quan và trang chủ đề, dùng chung cho tuần và khởi động
    Sidebar.tsx                    ← mục lục, tiến độ, chọn tuần
    ProgressControls.tsx           ← nút "đã hiểu", checklist mục tiêu
    FullStackMap.tsx               ← các ô chủ đề và bảng chi tiết của trang bản đồ
    Quiz.tsx                       ← trắc nghiệm: chọn là thấy giải thích, lưu điểm cao nhất
    QuizReview.tsx                 ← chọn tuần, số câu, rồi làm một bộ câu hỏi trộn
  content/
    types.ts                       ← kiểu dữ liệu Week, Topic, Video, Session, QuizQuestion
    roadmap.ts                     ← 5 giai đoạn, 52 tuần và checkpoint theo roadmap.sh
    fullstack-map.ts               ← chủ đề, mô tả và link học của trang bản đồ
    week-1.ts … week-7.ts          ← danh sách chủ đề, video, kế hoạch buổi
    week-N/*.html                  ← phần giải thích chi tiết của từng chủ đề
    week-N/quiz.ts                 ← trắc nghiệm của 8 chủ đề trong tuần
    khoi-dong-N.ts, khoi-dong-N/   ← tuần khởi động KN, cùng cấu trúc với week-N
  lib/
    content.ts                     ← đọc nội dung lúc build; `units` gộp tuần khởi động và tuần chính
    content.test.ts                ← test kiểm tra nội dung không thiếu, không sai
    progress.ts                    ← tiến độ học và điểm trắc nghiệm, lưu trong localStorage
    quiz.ts                        ← đảo thứ tự đáp án, giống nhau ở server và trình duyệt
```

## Thêm một tuần mới

1. Tạo `src/content/week-8.ts` theo mẫu `week-7.ts`: 8 chủ đề, bốn buổi, mục tiêu.
2. Tạo thư mục `src/content/week-8/` với một file `<slug>.html` cho mỗi chủ đề.
3. Tạo `src/content/week-8/quiz.ts` theo mẫu `week-7/quiz.ts`: ít nhất 5 câu cho mỗi chủ đề.
4. Thêm `week8` vào mảng `weeks` và `quiz8` vào `quizzes` trong `src/lib/content.ts`.
5. Chạy `npm run test:run`. Test sẽ báo nếu thiếu file nội dung, mã video sai định dạng, video giải thích dài quá 10 phút, buổi học trỏ tới chủ đề không tồn tại, hay trắc nghiệm thiếu câu hoặc sai quy tắc.

Tuần khởi động mới (K3) làm y hệt, với tên `khoi-dong-N.ts`, thư mục `khoi-dong-N/`, rồi thêm vào `warmups` và `warmupQuizzes`. Tiến độ của tuần khởi động lưu với khoá `kN/<slug>`, của tuần chính là `N/<slug>`.

### Khung một chủ đề

Mỗi file `week-N/<slug>.html` đi theo đúng thứ tự này, để người học luôn biết mình đang ở đâu trong bài:

| Phần | Viết thế nào |
| --- | --- |
| `<div class="tldr">` Trong một câu | Nó là gì trong 1–2 câu, kèm một ví dụ đời thường |
| `<h2>Vì sao cần …</h2>` | Không có nó thì vướng gì, tốt nhất có đoạn code "làm tay" để thấy rõ cái khó |
| `<h2>Từ khoá cần biết</h2>` + `<dl class="terms">` | Mọi thuật ngữ mới dùng trong bài, giải thích bằng lời thường |
| `<h2>… hoạt động thế nào</h2>` | Từng bước (`<ol class="steps">`), có sơ đồ nếu được |
| `<h2>Làm thử …</h2>` | Ví dụ nhỏ nhất chạy được, chia bước, có kết quả mong đợi |
| `<h2>Dùng trong …</h2>` | Áp vào API sách hoặc hocphi |
| `<h2>Bút đỏ …</h2>` | Những câu nghe đúng mà sai |
| `<h2>Tự kiểm tra</h2>` | 3 câu tự hỏi, đáp án ẩn trong `<details>` |
| `<h2>Câu hỏi phỏng vấn</h2>` | Câu hỏi và cách trả lời |
| `<div class="recap">` Nhớ 3 ý | Ba ý chính của bài |

Test kiểm mọi chủ đề có đủ các phần trên. Mẫu: `src/content/week-1/hono.html`.

### Trắc nghiệm

Mỗi câu là `{ q, correct, wrong, explain }`. Đáp án đúng viết riêng ở `correct`; lúc hiển thị, các lựa chọn được đảo thứ tự theo nội dung câu hỏi, nên người viết không phải lo vị trí. Test kiểm:

- Mỗi chủ đề ít nhất 5 câu, 2–3 đáp án sai, không trùng nhau, có giải thích.
- Không dùng "Tất cả đều đúng" hay "Cả A và B": thứ tự đáp án bị đảo nên những câu đó vô nghĩa.
- Đáp án đúng không được là câu dài nhất ở quá 40% số câu của một chủ đề, nếu không người học đoán theo độ dài. Viết đáp án sai cho cụ thể như đáp án đúng, mỗi cái là một hiểu nhầm có thật.
- Chỉ dùng thẻ `<code>`, `<strong>`, `<em>`, `<br>`; dấu `<` trong code viết `&lt;`.

### Video

Người học dễ nản trước một tutorial 40 phút. Nên mỗi chủ đề mở đầu bằng video giải thích ngắn, và video dài chỉ phát đúng đoạn cần xem.

| Trường | Viết thế nào |
| --- | --- |
| `id` | 11 ký tự sau `v=` trong link YouTube |
| `kind` | `giai-thich`: giải thích đúng khái niệm, tối đa 10 phút. `xem-them`: tutorial dài, podcast, bài nói đi sâu, ghi rõ là không bắt buộc |
| `minutes` | Độ dài thật của phần cần xem, lấy từ YouTube, không ước đoán |
| `start`, `end` | Số giây, khi chỉ cần một đoạn của video dài. Lấy theo chương (chapter) trong mô tả video, để đoạn cắt bắt đầu và kết thúc đúng chỗ người nói đổi ý |
| `why` | Đoạn này nói gì và vì sao xem nó. Với đoạn cắt, mở đầu bằng "Đoạn …" |

Test kiểm:

- Video đầu tiên là `giai-thich`, và mọi video `xem-them` xếp sau các video giải thích.
- Video `giai-thich` tối đa 10 phút. Tổng các video giải thích của một chủ đề tối đa 20 phút.
- Có `start`/`end` thì `minutes` phải khớp với độ dài đoạn, lệch không quá 1 phút.

Một video có thể xuất hiện nhiều lần trong cùng chủ đề với các đoạn khác nhau. Nếu chủ sở hữu tắt chế độ nhúng, video sẽ không phát trong trang. Khi đó dùng link "Mở trên YouTube" ngay dưới khung video (link mở đúng giây bắt đầu của đoạn), hoặc thay bằng video khác.

## Ghi chú kỹ thuật

- Video dùng `youtube-nocookie.com` và chỉ tải khi người học bấm phát, nên trang mở nhanh. Phụ đề tiếng Anh được bật sẵn nếu video có.
- Phông chữ được tự lưu qua các gói `@fontsource` trên npm (có bộ ký tự tiếng Việt), nên build không cần gọi tới Google Fonts.
- Tiến độ học chỉ lưu trong trình duyệt đang dùng, không đồng bộ giữa các máy.
- Next.js 16 có thay đổi lớn so với tài liệu cũ. Đọc `AGENTS.md` và `node_modules/next/dist/docs/` trước khi sửa code.
