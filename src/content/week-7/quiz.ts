import type { WeekQuiz } from '../types';

export const quiz: WeekQuiz = {
  'tai-nguyen': [
    {
      q: 'URL nào theo đúng quy ước REST để xoá khoản đóng số 9?',
      correct: '<code>DELETE /api/payments/9</code>',
      wrong: ['<code>POST /api/payments/delete?id=9</code>', '<code>GET /api/deletePayment/9</code>', '<code>DELETE /api/payment?id=9</code>'],
      explain: 'Hành động nằm ở method, id nằm trên đường dẫn, collection là danh từ số nhiều. <code>GET</code> để xoá còn nguy hiểm vì trình duyệt và công cụ tải trước link có thể tự gọi nó.',
    },
    {
      q: 'Giáo viên cần xem hoá đơn tháng 12 còn nợ. URL nào hợp lý nhất?',
      correct: '<code>GET /api/invoices?month=2026-12-01&amp;status=unpaid</code>',
      wrong: ['<code>GET /api/invoices/unpaid/2026-12-01</code>', '<code>GET /api/unpaidInvoicesByMonth?m=12</code>', '<code>POST /api/invoices/search</code> với body là điều kiện lọc'],
      explain: 'Bạn vẫn đang xem collection hoá đơn, chỉ là một phần của nó, nên điều kiện lọc nằm ở query string. Đường dẫn dùng để chọn tài nguyên, không để lọc.',
    },
    {
      q: 'Vì sao URL của hocphi không có <code>/teachers/{teacherId}/...</code>?',
      correct: 'Giáo viên là người đang đăng nhập, phải lấy từ phiên chứ không từ URL',
      wrong: ['Vì URL lồng hai cấp là sai quy ước REST', 'Vì Next.js không hỗ trợ hai tham số động trên một URL', 'Vì teacherId là số nên không đặt trên đường dẫn được'],
      explain: 'Id trên URL là thứ người dùng sửa được. Để <code>teacherId</code> ở đó là mời người khác đổi số để xem dữ liệu không phải của mình. Ai đang gọi luôn lấy từ phiên đăng nhập.',
    },
    {
      q: 'Tạo khoản đóng là <code>POST /api/invoices/{id}/payments</code>. Xoá một khoản đóng nên là gì?',
      correct: '<code>DELETE /api/payments/{id}</code>',
      wrong: ['<code>DELETE /api/invoices/{invoiceId}/payments/{id}</code>, cho đồng bộ với lúc tạo', '<code>POST /api/invoices/{id}/payments</code> với body <code>{ "delete": true }</code>', '<code>PATCH /api/invoices/{id}</code> với danh sách khoản đóng mới'],
      explain: 'Lúc tạo, khoản đóng chưa có id và phải thuộc một hoá đơn, nên URL nói rõ hoá đơn nào. Lúc xoá, nó đã có id riêng. Bắt gửi cả id hoá đơn chỉ thêm một chỗ có thể sai và thêm một tầng phải kiểm quyền.',
    },
    {
      q: 'Gửi tin nhắc nợ cho phụ huynh không phải xem, tạo, sửa hay xoá dữ liệu. Cách đặt URL nào tốt nhất?',
      correct: 'Coi lời nhắc là một tài nguyên: <code>POST /api/invoices/42/reminders</code>',
      wrong: ['<code>GET /api/invoices/42/remind</code>', '<code>POST /api/sendReminder?invoice=42</code>', '<code>PATCH /api/invoices/42</code> với body <code>{ "remind": true }</code>'],
      explain: 'Gửi nhắc nợ là tạo ra một lời nhắc, và bạn được thêm một thứ có thể liệt kê lại: đã nhắc mấy lần, lúc nào. <code>GET</code> không được có tác dụng phụ, còn URL có động từ thì không đoán được.',
    },
  ],
  'phuong-thuc': [
    {
      q: 'Nhóm method nào đều idempotent?',
      correct: '<code>GET</code>, <code>PUT</code>, <code>DELETE</code>',
      wrong: ['<code>GET</code>, <code>POST</code>, <code>PUT</code>', '<code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>', '<code>POST</code>, <code>PATCH</code>'],
      explain: 'Theo RFC 9110, các method an toàn cùng <code>PUT</code> và <code>DELETE</code> là idempotent. <code>POST</code> không, và <code>PATCH</code> không được đảm bảo vì còn tuỳ body.',
    },
    {
      q: '<code>DELETE /api/payments/9</code> lần một trả 204, lần hai trả 404. DELETE còn idempotent không?',
      correct: 'Còn, vì sau mỗi lần khoản đóng 9 đều không tồn tại',
      wrong: ['Không, vì hai lần trả hai status code khác nhau', 'Không, trừ khi lần hai cũng trả 204', 'Chỉ idempotent nếu có Idempotency-Key'],
      explain: 'Idempotent nói về trạng thái server, không nói về response. Trả 404 hay 204 ở lần hai đều được, miễn là nhất quán.',
    },
    {
      q: 'Phụ huynh 7 là <code>{ "phone": "0901234567", "name": null }</code>. Gửi <code>PATCH</code> với <code>{ "name": "Chị Lan" }</code>. Kết quả là gì?',
      correct: '<code>{ "phone": "0901234567", "name": "Chị Lan" }</code>',
      wrong: ['<code>{ "phone": null, "name": "Chị Lan" }</code>', '<code>{ "name": "Chị Lan" }</code>, trường phone bị xoá khỏi tài nguyên', 'Lỗi 422 vì thiếu trường phone'],
      explain: '<code>PATCH</code> chỉ đổi những trường được gửi. Đáp án có <code>phone: null</code> là kết quả của <code>PUT</code>, thứ thay cả tài nguyên.',
    },
    {
      q: 'Thư viện fetch của app tự gửi lại khi mất kết nối. Method nào không được để nó tự gửi lại?',
      correct: '<code>POST</code> không có Idempotency-Key',
      wrong: ['<code>DELETE</code>, vì lần hai sẽ trả 404', '<code>GET</code> có query string dài', '<code>PUT</code>, vì nó ghi đè dữ liệu'],
      explain: 'Server có thể đã làm xong rồi mới mất response. Gửi lại một <code>POST</code> ghi tiền là có thể ghi hai lần. <code>PUT</code> và <code>DELETE</code> idempotent nên gửi lại an toàn.',
    },
    {
      q: 'Vì sao tên cột trong câu <code>UPDATE</code> của <code>updateParent</code> lấy từ bảng <code>COLUMNS</code> trong code?',
      correct: 'Tên cột không đi qua tham số <code>$1</code> được, nên không được lấy từ client',
      wrong: ['Để câu SQL chạy nhanh hơn nhờ cache', 'Vì zod đổi tên trường thành camelCase', 'Vì PostgreSQL không nhận tên cột viết thường'],
      explain: 'Tham số chỉ thay được giá trị. Tên cột nằm thẳng trong chuỗi SQL, nên phải lấy từ một bảng cố định trong code. Như vậy kể cả khi zod lỡ cho lọt một trường lạ, client vẫn không chèn được gì vào SQL.',
    },
  ],
  'status-code': [
    {
      q: 'Ghi khoản đóng thành công. Response nào đúng nhất?',
      correct: '201, header <code>Location</code> trỏ tới khoản đóng mới, body là khoản đóng đó',
      wrong: ['200 với body <code>{ "success": true }</code>', '204 không có body, client tự gọi GET để lấy id', '202, vì khoản đóng còn chờ đối soát'],
      explain: '201 nói có thứ mới được tạo, <code>Location</code> nói nó ở đâu, và body giúp client khỏi gọi thêm một GET. 202 dành cho việc chưa làm xong, mà khoản đóng đã được ghi.',
    },
    {
      q: 'Client gửi <code>{"amount": "một trăm nghìn"}</code> với Content-Type đúng. Mã nào?',
      correct: '422',
      wrong: ['400', '415', '409'],
      explain: 'JSON đọc được, chỉ là giá trị sai kiểu, nên là 422. 400 dành cho body không đọc nổi như <code>{amount:</code>. 415 là sai Content-Type. 409 là xung đột với trạng thái hiện tại.',
    },
    {
      q: 'Tháng này giáo viên chưa có hoá đơn nào. <code>GET /api/invoices?month=2026-12-01</code> trả gì?',
      correct: '200 với <code>invoices: []</code>',
      wrong: ['404, vì không tìm thấy hoá đơn nào', '204 không có body', '422, vì tháng không có dữ liệu'],
      explain: 'Collection vẫn tồn tại, chỉ là chưa có phần tử. Trả 404 làm client phải coi "chưa có gì" là lỗi, còn 204 thì client phải xử lý riêng trường hợp không có body.',
    },
    {
      q: 'Route DELETE trả <code>Response.json({ ok: true }, { status: 204 })</code>. Chuyện gì xảy ra?',
      correct: 'Constructor ném TypeError vì 204 không được có body, client nhận 500',
      wrong: ['Client nhận 204, body bị bỏ qua', 'Client nhận 200 vì có body', 'Next.js tự đổi body thành rỗng và trả 204'],
      explain: 'Theo chuẩn Fetch, 204 nằm trong nhóm status không được có body. <code>Response.json</code> luôn tạo body, nên lỗi xảy ra ngay lúc tạo Response. Dùng <code>new Response(null, { status: 204 })</code>.',
    },
    {
      q: 'Giáo viên A gọi <code>GET /api/invoices/42</code>, hoá đơn của giáo viên B. Mã nào tốt nhất?',
      correct: '404, giống hệt khi hoá đơn không tồn tại',
      wrong: ['403, vì A đã đăng nhập nhưng không có quyền', '401, vì A không phải chủ hoá đơn', '409, vì hoá đơn thuộc người khác'],
      explain: 'Trả 403 cho người lạ biết hoá đơn 42 có thật, và họ có thể dò từng id. Khi việc tài nguyên có tồn tại hay không đã là thông tin cần giấu, trả 404.',
    },
  ],
  'loi-chuan': [
    {
      q: 'Content-Type của một lỗi theo RFC 9457 là gì?',
      correct: '<code>application/problem+json</code>',
      wrong: ['<code>application/json</code>', '<code>application/error+json</code>', '<code>application/json; charset=utf-8</code>, như mọi response khác'],
      explain: 'Header riêng cho client biết body là một lỗi theo chuẩn trước khi đọc nó. Trả lỗi bằng <code>Response.json</code> sẽ có <code>application/json</code>, nên test nên kiểm header này.',
    },
    {
      q: 'Client muốn hiện thông báo riêng cho lỗi đóng vượt. Nên so trường nào?',
      correct: '<code>type</code> hoặc <code>code</code>',
      wrong: ['<code>title</code>, vì nó cố định cho mỗi loại lỗi', '<code>detail</code>', '<code>instance</code>'],
      explain: '<code>title</code> và <code>detail</code> là chữ cho người đọc, có thể đổi lời hay dịch. <code>instance</code> khác nhau mỗi lần. <code>type</code> và <code>code</code> không bao giờ đổi với cùng một loại lỗi.',
    },
    {
      q: '<code>title</code> và <code>detail</code> khác nhau thế nào?',
      correct: '<code>title</code> giống nhau mỗi lần gặp loại lỗi đó, <code>detail</code> nói riêng về lần này',
      wrong: ['<code>title</code> cho người dùng cuối, <code>detail</code> chứa stack trace cho lập trình viên', '<code>title</code> bắt buộc phải là tiếng Anh, <code>detail</code> thì dịch được', 'Hai trường là một, chuẩn cho dùng tên nào cũng được'],
      explain: '"Số tiền vượt số còn thiếu" là title. "Hoá đơn 42 chỉ còn thiếu 700.000 đ" là detail. Stack trace không bao giờ được vào response.',
    },
    {
      q: 'Route ném lỗi ngoài dự kiến. Response 500 nên chứa gì?',
      correct: 'problem+json với một mã ngẫu nhiên, stack trace chỉ ghi vào log kèm mã đó',
      wrong: ['<code>err.message</code> và <code>err.stack</code> trong <code>detail</code> để dễ sửa', 'Body rỗng, vì lỗi 500 không cần giải thích', 'Câu SQL bị lỗi, để client biết thử lại câu khác'],
      explain: 'Stack trace và câu SQL lộ đường dẫn file, cấu trúc database, đôi khi cả dữ liệu. Một mã ngắn đủ để người dùng gửi cho bạn và bạn tìm trong log.',
    },
    {
      q: 'Chuyển hocphi sang problem+json, vì sao vẫn giữ trường <code>code</code>?',
      correct: 'Để code đang so mã lỗi vẫn chạy',
      wrong: ['Vì RFC 9457 bắt buộc có trường <code>code</code>', 'Để Next.js tự chọn status code từ nó', 'Vì <code>type</code> không được là URI'],
      explain: '<code>code</code> là một extension member, chuẩn cho phép thêm. Nó tiện để <code>switch</code> và khớp với các test đã viết. Trường bắt buộc duy nhất có giá trị mặc định là <code>type</code>, mặc định <code>about:blank</code>.',
    },
  ],
  'phan-trang': [
    {
      q: '<code>SELECT ... ORDER BY id DESC LIMIT 20 OFFSET 50000</code>. Database đọc khoảng bao nhiêu dòng?',
      correct: 'Khoảng 50.020 dòng, rồi bỏ đi 50.000',
      wrong: ['20 dòng, vì có index trên id', '50.000 dòng, không tính 20 dòng trả về', 'Cả bảng, bất kể OFFSET bao nhiêu'],
      explain: 'OFFSET không nhảy được. Database đi qua các dòng phía trước, đếm, rồi bỏ đi. Xem <code>actual rows</code> của dòng Index Scan trong EXPLAIN ANALYZE là thấy.',
    },
    {
      q: 'Đang xem trang 1 (hoá đơn 100 tới 81) thì có hoá đơn 101 mới. Bấm sang trang 2 bằng <code>OFFSET 20</code> thì sao?',
      correct: 'Hoá đơn 81 hiện lại ở đầu trang 2',
      wrong: ['Hoá đơn 101 hiện ở đầu trang 2', 'Hoá đơn 80 bị sót', 'Không có gì khác, OFFSET tính theo id'],
      explain: 'Có thêm một dòng ở đầu nên mọi dòng dịch xuống một vị trí. Bỏ 20 dòng đầu giờ dừng ở 82, nên trang 2 bắt đầu từ 81. Khi có dòng bị xoá thì ngược lại: một dòng bị sót.',
    },
    {
      q: 'Vì sao lấy <code>limit + 1</code> dòng trong câu SQL?',
      correct: 'Dòng dư cho biết còn trang sau mà không cần <code>COUNT(*)</code>',
      wrong: ['Để trang sau bắt đầu bằng dòng dư đó', 'Vì LIMIT trong PostgreSQL đếm từ 0', 'Để bù dòng bị trùng giữa hai trang'],
      explain: 'Có dòng thứ <code>limit + 1</code> nghĩa là còn dữ liệu, nên trả <code>nextCursor</code>. Dòng dư không được trả về, và trang sau bắt đầu sau dòng cuối đã trả.',
    },
    {
      q: 'Sắp xếp theo <code>billing_month DESC</code> để làm cursor. Vấn đề là gì?',
      correct: 'Nhiều hoá đơn chung một tháng, nên thứ tự không xác định và cursor có thể sót dòng',
      wrong: ['Cột kiểu date không làm cursor được', 'PostgreSQL không cho ORDER BY DESC kết hợp WHERE', 'Không có vấn đề gì, miễn có index trên billing_month'],
      explain: 'Luôn thêm một cột duy nhất làm cột phân định cuối: <code>ORDER BY billing_month DESC, id DESC</code>, và cursor mang cả hai giá trị.',
    },
    {
      q: 'Khi nào offset pagination vẫn là lựa chọn hợp lý?',
      correct: 'Bảng nhỏ, ít thay đổi, cần nhảy tới trang N',
      wrong: ['Danh sách cuộn vô tận trên điện thoại', 'Bảng lớn thay đổi liên tục', 'Khi cần trang sau không lặp dòng của trang trước'],
      explain: 'Cursor không nhảy được tới trang 7. Bảng quản trị vài trăm dòng cần số trang thì offset vẫn nhanh và đơn giản hơn.',
    },
  ],
  'loc-sap-xep': [
    {
      q: 'Cách an toàn để client chọn cột sắp xếp là gì?',
      correct: 'Ánh xạ tên client gửi qua một bảng cố định trong code',
      wrong: ['Đưa tên cột vào <code>ORDER BY $1</code>', 'Kiểm bằng regex chỉ cho chữ cái và gạch dưới, rồi ghép vào SQL', 'Escape dấu nháy trong tên cột rồi ghép vào SQL'],
      explain: 'Tham số không thay được tên cột. Regex chỉ chữ cái vẫn cho qua tên của một cột bạn không muốn lộ, như <code>password_hash</code>. Bảng cố định là cách duy nhất để không có chuỗi của client trong SQL.',
    },
    {
      q: 'Client gửi <code>?sotr=-amount</code> (gõ nhầm). API nên làm gì?',
      correct: 'Trả 422 chỉ ra tham số lạ',
      wrong: ['Bỏ qua và trả danh sách theo thứ tự mặc định', 'Đoán ý và sắp xếp theo amount', 'Trả 404 vì không có tham số đó'],
      explain: 'Bỏ qua lặng lẽ thì người gọi thấy danh sách không sắp xếp mà không biết vì sao. <code>strictObject</code> trả lỗi ngay, chỉ đúng tham số sai.',
    },
    {
      q: 'Đang ở trang 2 với <code>sort=-id</code>, giáo viên đổi sang <code>sort=-remaining</code> và gửi kèm cursor cũ. Nên làm gì?',
      correct: 'Trả 422, vì cursor thuộc cách sắp xếp khác',
      wrong: ['Dùng tiếp cursor, vì nó vẫn chứa id hợp lệ', 'Bỏ cursor và trả trang 2 theo cách sắp xếp mới', 'Trả 409 vì dữ liệu đã thay đổi'],
      explain: 'Cursor mang giá trị của cột đang sắp xếp. Đổi cột thì giá trị đó vô nghĩa và trang trả về sẽ sai mà không ai biết. Đặt tên cách sắp xếp vào cursor và từ chối khi không khớp.',
    },
    {
      q: 'Vì sao trang sau dùng <code>(remaining, id) &lt; ($4, $5)</code> chứ không chỉ <code>remaining &lt; $4</code>?',
      correct: 'Các hoá đơn cùng số còn thiếu sẽ bị sót',
      wrong: ['Vì PostgreSQL không cho so sánh một cột tính toán', 'Để câu chạy nhanh hơn nhờ index trên id', 'Vì remaining có thể là NULL'],
      explain: 'Các hoá đơn có cùng <code>remaining</code> với dòng cuối của trang trước sẽ bị bỏ qua hết nếu chỉ so một cột. So cả cặp thì chỉ bỏ đúng những dòng đã thấy.',
    },
    {
      q: 'Sắp xếp theo <code>remaining</code>, một cột tính ra sau <code>GROUP BY</code>. Index giúp được gì?',
      correct: 'Không giúp được phần sắp xếp, database phải tính hết rồi mới sắp',
      wrong: ['Index trên <code>amount</code> tự dùng được cho <code>remaining</code>', 'PostgreSQL tự tạo index tạm cho cột tính toán', 'Index trên <code>payments.invoice_id</code> làm sắp xếp nhanh như theo id'],
      explain: 'Không có index nào chứa sẵn giá trị chưa tồn tại trong bảng. Ở quy mô nhỏ thì ổn. Khi lớn, lưu <code>paid</code> thành cột thật, cập nhật cùng transaction với khoản đóng, rồi đánh index.',
    },
  ],
  openapi: [
    {
      q: 'OpenAPI và REST liên quan với nhau thế nào?',
      correct: 'REST là cách thiết kế API, OpenAPI là cách mô tả nó',
      wrong: ['OpenAPI là phiên bản mới của REST, thay thế nó từ năm 2017', 'Chỉ API GraphQL mới mô tả được bằng OpenAPI', 'OpenAPI là thư viện để viết server REST'],
      explain: 'OpenAPI là định dạng file mô tả các endpoint: tham số, body, response. API REST nào cũng mô tả được bằng nó. Swagger là tên cũ và giờ là tên bộ công cụ quanh chuẩn này.',
    },
    {
      q: 'Vì sao schema của request được sinh với <code>io: \'input\'</code>?',
      correct: 'Để mô tả đúng thứ client gửi lên',
      wrong: ['Vì OpenAPI chỉ nhận JSON Schema bản cũ', 'Để zod bỏ qua các refine', 'Vì schema output không chuyển được sang JSON'],
      explain: 'Với <code>\'output\'</code>, trường có <code>.default()</code> sẽ bị coi là bắt buộc, và <code>status</code> hiện là mảng sau transform, đều sai với điều client phải gửi.',
    },
    {
      q: 'Ràng buộc <code>.refine((d) =&gt; d.endsWith(\'-01\'))</code> hiện trong openapi.json thế nào?',
      correct: 'Không hiện, phải ghi vào <code>description</code> bằng <code>.meta()</code>',
      wrong: ['Thành một <code>pattern</code> regex mà zod tự suy ra từ hàm refine', 'Thành <code>format: "month"</code>', 'Thành một enum gồm 12 ngày mùng 1'],
      explain: 'JSON Schema không diễn tả được một hàm kiểm tra tuỳ ý, nên <code>z.toJSONSchema</code> bỏ qua refine. Người đọc tài liệu chỉ biết điều đó nếu bạn viết ra.',
    },
    {
      q: 'Test nào bắt được chuyện ai đó sửa schema mà quên chạy lại <code>npm run openapi</code>?',
      correct: 'So <code>public/openapi.json</code> trên đĩa với kết quả của <code>buildOpenApi()</code>',
      wrong: ['Mở file trong Swagger Editor', 'Kiểm file openapi.json có tồn tại', 'Parse response bằng <code>z.object</code>'],
      explain: 'Swagger Editor chỉ báo file sai định dạng, không biết file có khớp code không. Test so sánh đỏ ngay khi hai bên lệch nhau, và chạy được trong CI.',
    },
    {
      q: 'Schema response trong test nên dùng <code>z.strictObject</code> thay cho <code>z.object</code> vì sao?',
      correct: '<code>z.object</code> bỏ qua trường lạ thay vì báo lỗi',
      wrong: ['<code>z.object</code> không chuyển được sang JSON Schema', '<code>z.strictObject</code> parse nhanh hơn', '<code>z.object</code> bắt mọi trường phải có giá trị khác null'],
      explain: 'Đổi <code>remaining</code> thành <code>left</code>: với <code>z.object</code> test báo thiếu <code>remaining</code>, nhưng một trường thừa sẽ không bị phát hiện. <code>strictObject</code> bắt cả hai.',
    },
  ],
  'phien-ban-api': [
    {
      q: 'Thay đổi nào không phá vỡ client cũ?',
      correct: 'Thêm trường <code>status</code> vào mỗi hoá đơn trong response',
      wrong: ['Đổi tên <code>amount</code> thành <code>total</code>', 'Thêm trường bắt buộc <code>method</code> vào body tạo khoản đóng', 'Đổi <code>amount</code> từ số sang chuỗi'],
      explain: 'Client viết theo kiểu tolerant reader bỏ qua trường lạ. Đổi tên, đổi kiểu, hay thêm trường bắt buộc đều làm request hoặc code đọc response cũ bị sai.',
    },
    {
      q: '<code>GET /api/invoices</code> trước trả hết, giờ trả tối đa 50 dòng kèm <code>nextCursor</code>. Đây là gì?',
      correct: 'Thay đổi phá vỡ: client cũ thấy thiếu dữ liệu mà không có lỗi',
      wrong: ['Không phá vỡ, vì chỉ thêm trường nextCursor', 'Không phá vỡ, vì tên trường invoices giữ nguyên', 'Chỉ phá vỡ nếu status code đổi'],
      explain: 'Hình dạng response tương thích, nhưng hành vi đổi. Một tháng có 80 hoá đơn thì client cũ chỉ thấy 50. Đây là loại phá vỡ khó nhận ra nhất.',
    },
    {
      q: 'Header <code>Sunset</code> nói gì?',
      correct: 'Thời điểm endpoint sẽ ngừng hoạt động',
      wrong: ['Thời điểm endpoint bắt đầu bị khuyến cáo không dùng', 'Phiên bản mới nằm ở URL nào', 'Số giây client nên chờ trước khi thử lại'],
      explain: '<code>Deprecation</code> nói "từ lúc này đừng dùng nữa", <code>Sunset</code> nói "đến lúc này sẽ tắt", <code>Link</code> chỉ tới bản thay thế. Số giây chờ là <code>Retry-After</code>.',
    },
    {
      q: 'hocphi chỉ có một client là frontend của chính nó. Vẫn có lúc gặp thay đổi phá vỡ không?',
      correct: 'Có, lúc deploy tab cũ vẫn gọi API mới',
      wrong: ['Không, vì frontend và backend deploy cùng lúc', 'Không, vì Next.js tự giữ API cũ', 'Chỉ khi dùng nhiều server'],
      explain: 'Không có lần deploy nào đổi được mọi tab trình duyệt đang mở. Thay đổi phá vỡ nên chia hai bước: backend hiểu cả hai kiểu trước, bỏ kiểu cũ sau.',
    },
    {
      q: 'Đã qua ngày Sunset của <code>/api/v1/invoices</code> và log cho thấy không còn ai gọi. Bản v1 nên trả gì từ giờ?',
      correct: '410 Gone kèm problem+json chỉ sang v2',
      wrong: ['404, như một URL chưa từng tồn tại', '301 chuyển hướng mọi request sang <code>/api/v2/invoices</code>', '200 với dữ liệu rỗng'],
      explain: '410 nói rõ endpoint đã bị bỏ có chủ ý, và body cho biết đi đâu. Chuyển hướng sang v2 nguy hiểm vì v2 có thể trả hình dạng mà client cũ không hiểu.',
    },
  ],
};
