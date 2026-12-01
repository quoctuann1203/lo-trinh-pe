import type { WeekQuiz } from '../types';

export const quiz: WeekQuiz = {
  postgres: [
    {
      q: 'Trong mô hình client và server của Postgres, app Node của bạn đóng vai gì?',
      correct: 'Client: gửi câu SQL tới server Postgres ở cổng 5432',
      wrong: ['Server: Postgres chạy bên trong app', 'Không vai nào, app đọc thẳng file dữ liệu của Postgres trên đĩa', 'Server phụ, đồng bộ dữ liệu với Postgres'],
      explain: 'Postgres là một tiến trình riêng. App và <code>psql</code> đều là client nói chuyện với nó qua mạng.',
    },
    {
      q: 'Chạy <code>docker compose down</code> rồi <code>up</code> lại. Dữ liệu còn không?',
      correct: 'Còn, nếu compose có khai báo volume',
      wrong: ['Mất hết, vì container bị xoá', 'Còn, nhưng chỉ trong 24 giờ', 'Mất hết, trừ khi chạy <code>docker commit</code> trước khi tắt'],
      explain: 'Volume nằm ngoài container. Muốn xoá dữ liệu thật phải chạy <code>docker compose down -v</code>.',
    },
    {
      q: 'Vì sao nên đặt quy tắc dữ liệu ở database chứ không chỉ ở code?',
      correct: 'Mọi đường ghi dữ liệu đều đi qua database, nên quy tắc ở đó không bị bỏ qua',
      wrong: ['Vì code không kiểm được dữ liệu', 'Vì database chạy nhanh hơn code', 'Vì TypeScript không có kiểu số'],
      explain: 'Script nhập dữ liệu, code mới quên validate, hai request song song: tất cả đều phải qua ràng buộc của bảng.',
    },
    {
      q: 'Vì sao viết SQL trong file thay vì gõ tay trong <code>psql</code>?',
      correct: 'Để commit, xem lại và chạy lại được',
      wrong: ['Vì <code>psql</code> không cho gõ câu SQL dài quá một dòng', 'Vì file SQL chạy nhanh hơn', 'Vì Postgres chỉ đọc được file'],
      explain: 'Gõ tay thì mất khi đóng terminal. File SQL là lịch sử có thể chia sẻ và tái tạo.',
    },
    {
      q: 'Mật khẩu database thật nên nằm ở đâu?',
      correct: 'Biến môi trường, không bao giờ trong Git',
      wrong: ['Trong <code>compose.yaml</code> commit lên GitHub', 'Trong README', 'Trong comment của file SQL'],
      explain: 'Mật khẩu trong compose chỉ chấp nhận được cho database tập trên máy mình.',
    },
  ],
  select: [
    {
      q: 'Tìm sách chưa có giá. Câu nào đúng?',
      correct: '<code>WHERE price IS NULL</code>',
      wrong: ['<code>WHERE price = NULL</code>', '<code>WHERE price = 0</code>', '<code>WHERE price == NULL</code>'],
      explain: 'NULL là "không biết", không bằng gì cả, kể cả NULL. <code>= NULL</code> luôn ra 0 dòng.',
    },
    {
      q: 'Database chạy các phần của câu SELECT theo thứ tự nào?',
      correct: 'FROM, WHERE, SELECT, ORDER BY, LIMIT',
      wrong: ['SELECT, FROM, WHERE, ORDER BY, LIMIT', 'FROM, SELECT, WHERE, LIMIT, ORDER BY', 'WHERE, FROM, SELECT, LIMIT, ORDER BY'],
      explain: 'Đó là lý do bạn không dùng được bí danh đặt trong SELECT ở mệnh đề WHERE.',
    },
    {
      q: 'Phân trang bằng <code>LIMIT 10 OFFSET 20</code> mà không có ORDER BY. Có vấn đề gì?',
      correct: 'Thứ tự không được đảm bảo, trang sau có thể trùng hoặc sót dòng',
      wrong: ['Không vấn đề gì, database trả theo thứ tự chèn', 'Câu lệnh báo lỗi cú pháp', 'OFFSET bị bỏ qua'],
      explain: 'Không có ORDER BY thì thứ tự là ngẫu nhiên về mặt ý nghĩa. Phân trang luôn kèm ORDER BY trên cột duy nhất.',
    },
    {
      q: 'Vì sao không nên dùng <code>SELECT *</code> trong code thật?',
      correct: 'Bảng thêm cột lớn là truy vấn chậm đi và có thể lộ dữ liệu không nên trả ra',
      wrong: ['Vì Postgres cấm <code>SELECT *</code>', 'Vì <code>*</code> không lấy được cột kiểu text', 'Vì nó luôn chậm hơn gấp mười lần'],
      explain: 'Liệt kê đúng cột cần giữ cho API ổn định khi schema thay đổi.',
    },
    {
      q: '<code>ORDER BY price DESC</code> sắp xếp thế nào?',
      correct: 'Giá cao trước, giá thấp sau',
      wrong: ['Giá thấp trước, giá cao sau', 'Theo thứ tự chèn vào', 'Theo bảng chữ cái của tên sách'],
      explain: 'DESC là giảm dần, ASC (mặc định) là tăng dần.',
    },
  ],
  'ghi-du-lieu': [
    {
      q: '<code>UPDATE books SET price = 0 WHERE id = 999</code> chạy không lỗi, báo <code>UPDATE 0</code>. Nghĩa là gì?',
      correct: 'Không dòng nào khớp, không có gì được sửa',
      wrong: ['Đã sửa thành công, nhưng database chưa kịp đếm số dòng', 'Đã sửa mọi dòng', 'Câu lệnh bị huỷ vì lỗi'],
      explain: 'Không khớp dòng nào vẫn là thành công. Code phải kiểm số dòng bị ảnh hưởng để trả 404.',
    },
    {
      q: 'Thêm một cuốn sách và cần id của nó. Cách tốt nhất?',
      correct: '<code>INSERT ... RETURNING id</code>',
      wrong: ['INSERT rồi SELECT lại theo tên sách', 'Lấy <code>max(id)</code> sau khi INSERT', 'Tự sinh id bằng <code>Math.random()</code>'],
      explain: 'Hai sách có thể trùng tên, và giữa hai câu lệnh người khác có thể đã chèn thêm dòng.',
    },
    {
      q: 'Trước khi chạy một câu UPDATE hay DELETE quan trọng, nên làm gì?',
      correct: 'Chạy SELECT với đúng WHERE đó để xem những dòng sẽ bị đổi',
      wrong: ['Chạy thử trên production một lần', 'Bỏ WHERE để chắc chắn đủ dòng', 'Tắt các ràng buộc của bảng'],
      explain: 'Quên WHERE là lỗi đắt nhất: sửa hay xoá cả bảng.',
    },
    {
      q: 'UPSERT trong Postgres viết thế nào?',
      correct: '<code>INSERT ... ON CONFLICT ... DO UPDATE</code>',
      wrong: ['<code>UPDATE OR INSERT</code>', '<code>INSERT ... IF NOT EXISTS</code>', '<code>MERGE INTO ... ON ERROR</code>'],
      explain: 'Thêm nếu chưa có, cập nhật nếu đã có, dựa trên một ràng buộc UNIQUE.',
    },
    {
      q: 'Đã tự escape dấu nháy rồi ghép chuỗi vào SQL. Đã an toàn chưa?',
      correct: 'Chưa: tự escape dễ sót, chỉ dùng tham số <code>$1</code>',
      wrong: ['Rồi, vì dấu nháy là ký tự duy nhất phá được câu SQL', 'Rồi, nếu dùng thêm <code>trim()</code>', 'Chưa, phải mã hoá base64 trước'],
      explain: 'Câu truy vấn có tham số gửi giá trị riêng với câu lệnh, nên database không bao giờ đọc nó như SQL.',
    },
  ],
  'rang-buoc': [
    {
      q: 'Đã validate bằng zod ở API. Có còn cần ràng buộc trong database không?',
      correct: 'Có: ràng buộc chặn mọi đường ghi khác, như script hay request song song',
      wrong: ['Không, zod đã đủ', 'Chỉ cần nếu không dùng TypeScript', 'Không, ràng buộc làm database chậm'],
      explain: 'zod cho người dùng lỗi dễ hiểu sớm. Ràng buộc bảo vệ dữ liệu dù nó đến từ đâu.',
    },
    {
      q: 'Chống trùng email bằng cách SELECT kiểm tra trước rồi mới INSERT. Có vấn đề gì?',
      correct: 'Hai request cùng SELECT, cùng thấy chưa có, cùng INSERT',
      wrong: ['SELECT không tìm được email có chữ hoa nên vẫn để lọt dòng trùng', 'Không vấn đề gì nếu SELECT nhanh', 'INSERT sẽ ghi đè dòng cũ'],
      explain: 'Chỉ ràng buộc UNIQUE chặn được race condition này.',
    },
    {
      q: 'Lưu số tiền học phí bằng kiểu nào?',
      correct: '<code>bigint</code> theo đơn vị nhỏ nhất, hoặc <code>numeric</code>',
      wrong: ['<code>float</code> để tính phần trăm giảm giá cho dễ dàng', '<code>real</code>', '<code>text</code>'],
      explain: 'Số thực có sai số làm tròn. Với tiền đồng, <code>bigint</code> là đủ và chính xác.',
    },
    {
      q: 'Ràng buộc nào đảm bảo <code>price</code> không âm?',
      correct: '<code>CHECK (price &gt;= 0)</code>',
      wrong: ['<code>NOT NULL</code>', '<code>UNIQUE</code>', '<code>DEFAULT 0</code> kèm <code>NOT NULL</code>'],
      explain: 'CHECK cho phép viết điều kiện tuỳ ý trên một dòng. <code>DEFAULT</code> chỉ điền giá trị khi bạn không nhắc tới cột.',
    },
    {
      q: 'PRIMARY KEY đảm bảo điều gì?',
      correct: 'Không rỗng và không trùng',
      wrong: ['Chỉ không trùng, còn rỗng thì vẫn được', 'Chỉ không rỗng', 'Tự tăng dần'],
      explain: 'Khoá chính tương đương NOT NULL cộng UNIQUE. Tự tăng là chuyện riêng của IDENTITY.',
    },
  ],
  join: [
    {
      q: 'Liệt kê mọi tác giả, kể cả người chưa có sách. Dùng JOIN nào?',
      correct: '<code>authors LEFT JOIN books</code>',
      wrong: ['<code>authors JOIN books</code>', '<code>books LEFT JOIN authors</code>', '<code>authors CROSS JOIN books</code>'],
      explain: 'LEFT JOIN giữ mọi dòng bảng bên trái. Tác giả không có sách vẫn hiện, cột sách là NULL.',
    },
    {
      q: 'Sau <code>LEFT JOIN books</code>, bạn thêm <code>WHERE books.price &gt; 100000</code>. Chuyện gì xảy ra?',
      correct: 'Tác giả không có sách bị loại, LEFT JOIN thành JOIN thường',
      wrong: ['Không đổi gì, tác giả không có sách vẫn hiện với cột sách là NULL', 'Câu lệnh báo lỗi', 'Chỉ còn tác giả không có sách'],
      explain: 'NULL &gt; 100000 không đúng, nên dòng NULL bị lọc. Đặt điều kiện vào ON để giữ LEFT JOIN.',
    },
    {
      q: 'Tìm học sinh chưa có khoản đóng nào. Vì sao tránh <code>NOT IN (SELECT ...)</code>?',
      correct: 'Chỉ cần truy vấn con có một NULL là ra 0 dòng',
      wrong: ['Vì NOT IN không chạy với số', 'Vì NOT IN luôn chậm hơn gấp đôi', 'Vì Postgres không hỗ trợ NOT IN'],
      explain: 'Dùng <code>NOT EXISTS</code>, hoặc LEFT JOIN rồi lọc <code>IS NULL</code>.',
    },
    {
      q: 'Postgres có tự tạo index cho cột khoá ngoại không?',
      correct: 'Không, chỉ cho PRIMARY KEY và UNIQUE',
      wrong: ['Có, cho mọi khoá ngoại', 'Có, nếu bảng trên 1.000 dòng', 'Chỉ khi khoá ngoại có khai báo ON DELETE CASCADE'],
      explain: 'Cột khoá ngoại hay dùng để JOIN thì phải tự tạo index.',
    },
    {
      q: 'JOIN hoá đơn với khoản đóng rồi <code>SUM(invoices.amount)</code>. Có thể sai ở đâu?',
      correct: 'Hoá đơn có nhiều khoản đóng bị nhân bản, tiền bị cộng nhiều lần',
      wrong: ['SUM không cộng được kiểu bigint', 'JOIN bỏ mất hoá đơn có khoản đóng', 'Không thể sai, SUM luôn đúng'],
      explain: 'JOIN với bảng "nhiều" lặp lại dòng bên "một". Cộng tiền phải tính trên đúng mức chi tiết.',
    },
  ],
  'group-by': [
    {
      q: 'Sau <code>classes LEFT JOIN students</code>, đếm số học sinh mỗi lớp. Dùng gì để lớp trống ra 0?',
      correct: '<code>COUNT(students.id)</code>',
      wrong: ['<code>COUNT(*)</code>', '<code>SUM(1)</code>', '<code>COUNT(classes.id)</code>'],
      explain: '<code>COUNT(cột)</code> bỏ qua NULL. Lớp trống có một dòng với cột học sinh là NULL, nên <code>COUNT(*)</code> ra 1.',
    },
    {
      q: '<code>SUM(amount)</code> của một nhóm không có dòng nào trả về gì?',
      correct: '<code>NULL</code>',
      wrong: ['<code>0</code>', 'Lỗi', 'Chuỗi rỗng'],
      explain: 'Bọc <code>COALESCE(SUM(amount), 0)</code> khi bạn cần số 0.',
    },
    {
      q: 'Chỉ giữ các lớp có trên 10 học sinh. Điều kiện đặt ở đâu?',
      correct: '<code>HAVING COUNT(*) &gt; 10</code>',
      wrong: ['<code>WHERE COUNT(*) &gt; 10</code>', '<code>GROUP BY COUNT(*) &gt; 10</code>', '<code>ORDER BY COUNT(*) &gt; 10</code>'],
      explain: 'WHERE lọc dòng trước khi gom, HAVING lọc nhóm sau khi gom. Điều kiện trên hàm tổng hợp phải ở HAVING.',
    },
    {
      q: 'Trong Postgres, <code>7 / 2</code> ra bao nhiêu?',
      correct: '3',
      wrong: ['3.5', '4', 'Lỗi'],
      explain: 'Hai số nguyên chia nhau ra số nguyên. Muốn có phần lẻ thì ép một bên sang <code>numeric</code>.',
    },
    {
      q: 'Đếm riêng số hoá đơn đã trả và chưa trả trong cùng một câu. Dùng gì?',
      correct: '<code>COUNT(*) FILTER (WHERE ...)</code>',
      wrong: ['Hai câu SELECT riêng rồi cộng trong code', '<code>GROUP BY</code> hai lần', '<code>HAVING</code> với hai điều kiện'],
      explain: 'FILTER cho phép nhiều phép đếm có điều kiện trên cùng một lần quét bảng.',
    },
  ],
  'du-lieu-hoc-phi': [
    {
      q: 'Thiết kế schema học phí nên bắt đầu từ đâu?',
      correct: 'Những câu hỏi giáo viên cần trả lời mỗi tháng',
      wrong: ['Danh sách bảng và cột của một app thu học phí tương tự', 'Giao diện màn hình chính', 'Số dòng dữ liệu dự kiến'],
      explain: 'Câu hỏi quyết định bảng nào cần, cột nào cần, và quan hệ nào database phải bảo vệ.',
    },
    {
      q: 'Vì sao lưu từng khoản đóng thay vì một cột <code>paid</code> đúng/sai trên hoá đơn?',
      correct: 'Thực tế có đóng thiếu, đóng nhiều lần, hoàn tiền',
      wrong: ['Vì Postgres không có kiểu boolean', 'Vì cột boolean chiếm nhiều chỗ', 'Để có nhiều dòng dữ liệu hơn'],
      explain: 'Trạng thái "đã đóng đủ" được tính ra từ các khoản đóng, không lưu riêng để khỏi lệch nhau.',
    },
    {
      q: 'Vì sao hoá đơn lưu số tiền riêng thay vì luôn lấy học phí hiện tại của lớp?',
      correct: 'Học phí đổi theo thời gian, hoá đơn cũ phải giữ số tiền lúc lập',
      wrong: ['Để truy vấn nhanh hơn', 'Vì không JOIN được hai bảng', 'Đó là lặp dữ liệu, không nên làm'],
      explain: 'Tháng sau giáo viên tăng học phí thì hoá đơn tháng trước vẫn phải đúng số đã tính.',
    },
    {
      q: 'Trong quan hệ một-nhiều giữa hoá đơn và khoản đóng, khoá ngoại nằm ở bảng nào?',
      correct: 'Bảng khoản đóng (<code>payments.invoice_id</code>)',
      wrong: ['Bảng hoá đơn, qua cột <code>invoices.payment_id</code>', 'Cả hai bảng', 'Một bảng thứ ba'],
      explain: 'Bảng phía "nhiều" giữ khoá ngoại trỏ về phía "một".',
    },
    {
      q: '<code>generate_series(1, 50)</code> dùng để làm gì trong bài?',
      correct: 'Sinh nhanh nhiều dòng dữ liệu mẫu',
      wrong: ['Tạo index cho 50 cột', 'Chia bảng thành 50 phần', 'Giới hạn kết quả truy vấn ở tối đa 50 dòng'],
      explain: 'Hàm sinh một dãy số hay ngày, dùng như một bảng để INSERT hàng nghìn dòng mẫu.',
    },
  ],
  'chi-muc': [
    {
      q: 'Index giúp truy vấn nhanh hơn thế nào?',
      correct: 'Nhảy thẳng tới dòng cần thay vì đọc cả bảng',
      wrong: ['Nén bảng cho nhỏ lại', 'Lưu sẵn kết quả của các truy vấn đã chạy trước đó', 'Chạy truy vấn trên nhiều CPU'],
      explain: 'Như mục lục cuối sách: tra ra số trang rồi lật thẳng tới đó.',
    },
    {
      q: 'Index có giá gì?',
      correct: 'Tốn chỗ trên đĩa và làm INSERT, UPDATE chậm hơn',
      wrong: ['Không có giá gì', 'Làm SELECT chậm hơn', 'Phải trả phí bản quyền'],
      explain: 'Mỗi lần ghi, mọi index của bảng cũng phải cập nhật. Index thừa là chi phí không đổi lại được gì.',
    },
    {
      q: 'Đã tạo index mà EXPLAIN vẫn báo Seq Scan. Lý do thường gặp?',
      correct: 'Bảng còn nhỏ, hoặc điều kiện khớp quá nhiều dòng',
      wrong: ['Postgres bị lỗi, cần cài lại', 'Index chưa được commit', 'Phải khởi động lại database thì index mới có hiệu lực'],
      explain: 'Đọc cả bảng nhỏ đôi khi rẻ hơn đi qua index. Thử với dữ liệu lớn và chạy <code>ANALYZE</code>.',
    },
    {
      q: 'Trước khi thêm index cho một truy vấn chậm, nên làm gì?',
      correct: 'Đo bằng <code>EXPLAIN ANALYZE</code>',
      wrong: ['Thêm index cho mọi cột trong WHERE', 'Tăng RAM cho server', 'Xoá bớt dữ liệu cũ'],
      explain: 'Đo trước và sau để biết index có thật sự được dùng và giúp được bao nhiêu.',
    },
    {
      q: 'Cột nào nên được cân nhắc đặt index?',
      correct: 'Cột hay dùng để lọc, nối bảng hoặc sắp xếp',
      wrong: ['Mọi cột kiểu text', 'Cột ít khi đọc nhưng hay ghi', 'Cột chỉ có hai giá trị đúng/sai'],
      explain: 'Ví dụ <code>payments.invoice_id</code> dùng để JOIN. Cột ít khi đọc thì index chỉ thêm chi phí ghi.',
    },
  ],
};
