import type { WeekQuiz } from '../types';

export const quiz: WeekQuiz = {
  'ket-noi': [
    {
      q: 'Vì sao không mở một kết nối Postgres mới trong mỗi handler?',
      correct: 'Mở kết nối tốn thời gian, và lúc đông người sẽ chạm giới hạn <code>max_connections</code>',
      wrong: ['Vì Postgres chỉ cho một kết nối mỗi app', 'Vì kết nối mới không đọc được dữ liệu cũ', 'Vì pg không có hàm đóng kết nối'],
      explain: 'Tạo một pool duy nhất khi app khởi động và dùng chung. Mỗi request mượn rồi trả.',
    },
    {
      q: 'Khi nào dùng <code>pool.connect()</code> thay vì <code>pool.query()</code>?',
      correct: 'Khi cần nhiều câu SQL trên cùng một kết nối, như transaction',
      wrong: ['Khi câu SQL dài hơn 100 ký tự hoặc kết quả có hơn một nghìn dòng', 'Khi cần đọc nhanh hơn', 'Khi chạy câu SELECT'],
      explain: '<code>pool.query</code> tự mượn và trả. <code>pool.connect</code> giữ một kết nối, và bạn phải tự <code>release()</code>.',
    },
    {
      q: '<code>connectionTimeoutMillis</code> mặc định là 0. Hậu quả khi pool cạn?',
      correct: 'Request chờ mãi thay vì báo lỗi',
      wrong: ['Request báo lỗi ngay lập tức', 'Pool tự mở thêm kết nối không giới hạn', 'Postgres tự tăng max_connections'],
      explain: '0 nghĩa là không giới hạn thời gian chờ. Đặt vài giây để lỗi lộ ra.',
    },
    {
      q: 'Tăng <code>max</code> của pool lên 200 có làm app chịu được nhiều người hơn không?',
      correct: 'Thường không: database bị giới hạn CPU và số kết nối, pool vừa phải cộng hàng đợi thường nhanh hơn',
      wrong: ['Có, càng nhiều kết nối càng nhanh', 'Có, nếu máy có nhiều RAM', 'Không, vì pg giới hạn max là 10'],
      explain: 'Nhớ nhân max với số bản app đang chạy: 5 bản app với max 200 là 1.000 kết nối.',
    },
    {
      q: 'Chuỗi kết nối database nên đặt ở đâu?',
      correct: 'File <code>.env</code> không commit, đọc qua biến môi trường',
      wrong: ['Hằng số trong <code>pool.ts</code>', 'Trong <code>package.json</code>', 'Trong README để người mới clone repo là chạy được ngay'],
      explain: 'Chuỗi kết nối có cả mật khẩu. Nó không được nằm trong lịch sử Git.',
    },
  ],
  'tham-so': [
    {
      q: 'Vì sao truy vấn có tham số <code>$1</code> chặn được SQL injection?',
      correct: 'Giá trị được gửi riêng với câu lệnh, database luôn hiểu nó là dữ liệu',
      wrong: ['pg tự xoá mọi dấu nháy trong giá trị', 'Postgres chặn mọi chuỗi có chữ DROP', 'Tham số được mã hoá trước khi gửi'],
      explain: 'Như ô trống trên tờ đơn: ai điền gì vào ô cũng chỉ là nội dung của ô.',
    },
    {
      q: 'Đã validate tên sách bằng zod. Ghép tên đó vào chuỗi SQL có an toàn không?',
      correct: 'Không: một tên hợp lệ vẫn có thể chứa dấu nháy',
      wrong: ['Có, zod đã kiểm', 'Có, nếu tên dưới 200 ký tự', 'Không, vì zod không kiểm được chuỗi tiếng Việt có dấu'],
      explain: 'Validate kiểm hình dạng dữ liệu, tham số tách dữ liệu khỏi lệnh. Hai lớp khác nhau, cần cả hai.',
    },
    {
      q: 'Cho người dùng chọn cột sắp xếp bằng <code>ORDER BY $1</code>. Chuyện gì xảy ra?',
      correct: 'Không lỗi nhưng không sắp xếp gì: tham số không thay được tên cột',
      wrong: ['Sắp xếp đúng theo cột được chọn', 'Postgres báo lỗi cú pháp', 'Bị SQL injection'],
      explain: '<code>$1</code> thành một giá trị hằng, mọi dòng cùng giá trị. Chọn tên cột từ một danh sách cho phép.',
    },
    {
      q: 'Dùng ORM như Drizzle hay Prisma có bao giờ bị SQL injection không?',
      correct: 'Có, nếu ghép chuỗi vào các hàm SQL thô như <code>raw</code> hay <code>unsafe</code>',
      wrong: ['Không bao giờ', 'Chỉ khi dùng MySQL', 'Chỉ khi project không bật TypeScript để kiểm kiểu của câu truy vấn'],
      explain: 'ORM an toàn khi dùng đúng API. Cửa "raw" vẫn là SQL bạn tự viết.',
    },
    {
      q: 'Tìm sách theo danh sách id <code>[1, 2, 3]</code> an toàn bằng tham số. Viết thế nào?',
      correct: '<code>WHERE id = ANY($1)</code> với mảng làm giá trị',
      wrong: ['<code>WHERE id IN ($1)</code> với giá trị là chuỗi "1,2,3" đã nối sẵn', 'Ghép <code>ids.join(\',\')</code> vào câu SQL', '<code>WHERE id IN $1</code>'],
      explain: 'pg gửi mảng JavaScript thành mảng Postgres. <code>ANY</code> so với từng phần tử.',
    },
  ],
  'kho-du-lieu': [
    {
      q: '<code>SELECT count(*)</code> qua pg mặc định trả về gì trong JavaScript?',
      correct: 'Chuỗi, ví dụ <code>\'3\'</code>',
      wrong: ['Số <code>3</code>', 'Một <code>BigInt</code> <code>3n</code> của JavaScript', 'Mảng <code>[3]</code>'],
      explain: '<code>count(*)</code> là bigint, có thể vượt giới hạn của <code>number</code>, nên pg trả chuỗi. <code>"3" + 1</code> là <code>"31"</code>.',
    },
    {
      q: 'Vì sao giữ cột <code>date</code> ở dạng chuỗi <code>YYYY-MM-DD</code> thay vì để pg tạo <code>Date</code>?',
      correct: 'pg tạo Date lúc nửa đêm theo múi giờ máy chạy Node, nên ngày có thể lệch giữa các máy',
      wrong: ['Vì Date không so sánh được', 'Vì chuỗi chiếm ít bộ nhớ hơn', 'Vì Postgres không có kiểu date'],
      explain: 'Ngày trên lịch không có múi giờ. Đổi sang Date là gắn thêm một múi giờ không ai chọn.',
    },
    {
      q: 'Đã ghi <code>pool.query&lt;BookRow&gt;(...)</code>. Kiểu trả về có chắc đúng không?',
      correct: 'Không: đó chỉ là lời hứa với TypeScript, không ai kiểm lúc chạy',
      wrong: ['Có, pg kiểm từng cột', 'Có, nếu bật strict mode thì TypeScript kiểm từng dòng trả về lúc chạy', 'Có, nếu cột có NOT NULL'],
      explain: 'Test trên database thật mới bắt được tên cột sai hay kiểu lệch.',
    },
    {
      q: 'Hàm <code>getBook(id)</code> không tìm thấy sách. Theo quy ước của bài, nó nên làm gì?',
      correct: 'Trả <code>null</code>, để route hoặc service quyết định trả 404',
      wrong: ['Ném <code>HTTPException(404)</code> để route khỏi phải kiểm tra', 'Trả object rỗng <code>{}</code>', 'Trả cuốn sách đầu tiên'],
      explain: 'Store không biết về HTTP. Nó chỉ nói "không có", tầng trên quyết định trả gì cho client.',
    },
    {
      q: 'Lợi ích chính của lớp store là gì?',
      correct: 'Mọi SQL và việc đổi kiểu của một loại dữ liệu nằm ở một chỗ',
      wrong: ['Làm truy vấn chạy nhanh hơn', 'Tự sinh migration', 'Không cần test nữa'],
      explain: 'Route và service làm việc với object sạch, không phải biết tên cột hay chuỗi số.',
    },
  ],
  'test-voi-db': [
    {
      q: 'Vì sao không chạy test trên database dev?',
      correct: 'Test sẽ xoá dữ liệu bạn đang dùng, và schema dev có thể khác migration',
      wrong: ['Vì database dev chạy chậm', 'Vì Vitest không kết nối được database dev', 'Vì dev không có bảng'],
      explain: 'Dùng database test riêng, dựng lại từ migration trước cả bộ test.',
    },
    {
      q: 'Mock <code>pool.query</code> để test lớp store có vấn đề gì?',
      correct: 'Chỉ kiểm bạn gọi đúng chuỗi SQL vừa viết, không bắt được SQL sai hay ràng buộc thiếu',
      wrong: ['Mock làm test chậm hơn', 'Vitest không mock được pg', 'Không có vấn đề gì'],
      explain: 'Store là chỗ nói chuyện với database, nên phải được test trên database thật.',
    },
    {
      q: 'Dọn dữ liệu trước mỗi test bằng gì cho nhanh?',
      correct: '<code>TRUNCATE ... RESTART IDENTITY</code>',
      wrong: ['<code>DROP DATABASE</code> rồi tạo lại', '<code>DELETE FROM</code> từng bảng trong vòng lặp', 'Khởi động lại container'],
      explain: 'TRUNCATE xoá sạch rất nhanh, RESTART IDENTITY đặt lại bộ đếm id để test dễ đoán.',
    },
    {
      q: 'Vì sao các file test dùng chung một database thì nên chạy tuần tự?',
      correct: 'Để test này không dọn mất dữ liệu của test kia',
      wrong: ['Vì Postgres không nhận hai kết nối', 'Để test chạy nhanh hơn', 'Vì Vitest không chạy song song được khi có kết nối database'],
      explain: 'Một test TRUNCATE giữa lúc test khác đang chạy là test đỏ ngẫu nhiên.',
    },
    {
      q: '<code>globalSetup</code> của Vitest dùng để làm gì trong bài?',
      correct: 'Dựng database test từ migration một lần trước cả bộ test',
      wrong: ['Chạy trước mỗi test để TRUNCATE và dọn sạch dữ liệu của test trước', 'Cấu hình màu cho báo cáo', 'Tắt database sau khi test xong'],
      explain: 'Dọn dữ liệu trước mỗi test là việc của <code>beforeEach</code>.',
    },
  ],
  'loi-database': [
    {
      q: 'Mã lỗi Postgres <code>23505</code> nghĩa là gì?',
      correct: 'Vi phạm UNIQUE: giá trị đã tồn tại',
      wrong: ['Vi phạm khoá ngoại: trỏ tới dòng không tồn tại', 'Sai kiểu dữ liệu', 'Mất kết nối'],
      explain: '23505 thường chuyển thành 409. 23503 là khoá ngoại, 22P02 là sai dạng kiểu.',
    },
    {
      q: 'Chặn ISBN trùng đúng cách là gì?',
      correct: 'Cứ INSERT, để UNIQUE chặn, rồi bắt lỗi 23505 theo tên ràng buộc',
      wrong: ['SELECT kiểm tra trước, chưa có mới INSERT', 'Kiểm trong một Map trong bộ nhớ', 'Thêm <code>ON CONFLICT DO NOTHING</code> và trả 201'],
      explain: 'Hai request cùng lúc đều thấy "chưa có" nếu kiểm trước. Ràng buộc là thứ duy nhất thấy mọi request.',
    },
    {
      q: 'Vì sao dùng <code>err.code</code> thay vì kiểm <code>err.message</code> có chữ "duplicate"?',
      correct: 'Message là câu cho người đọc và có thể đổi, code thì ổn định',
      wrong: ['Vì message luôn trống', 'Vì code ngắn hơn', 'Vì message không có trong kiểu lỗi của pg nên TypeScript báo lỗi'],
      explain: 'Thêm <code>err.constraint</code> để biết chính xác cột nào trùng.',
    },
    {
      q: 'Có nên trả <code>err.detail</code> của Postgres cho client để dễ debug?',
      correct: 'Không: nó chứa giá trị thật, có thể là thông tin của người khác',
      wrong: ['Có, client cần biết lỗi gì', 'Có, nếu là môi trường production', 'Chỉ khi lỗi là 500'],
      explain: 'Ghi detail vào log. Client nhận một thông báo đã được bạn viết.',
    },
    {
      q: 'Lỗi database không có trong bảng chuyển mã. Trả gì?',
      correct: '500, không lộ chi tiết, ghi log đầy đủ',
      wrong: ['400, vì lỗi lạ thường là do client gửi sai dữ liệu', '404', '200 kèm thông báo lỗi'],
      explain: 'Lỗi lạ là lỗi của server. Đổ cho client bằng 4xx là che giấu bug.',
    },
  ],
  transaction: [
    {
      q: '<code>await pool.query(\'BEGIN\')</code>, rồi hai câu INSERT bằng <code>pool.query</code>, rồi COMMIT. Sai ở đâu?',
      correct: 'Mỗi <code>pool.query</code> có thể đi một kết nối khác, nên không có transaction nào',
      wrong: ['BEGIN phải viết thường', 'Thiếu dấu chấm phẩy sau BEGIN', 'Không sai, đó là cách đúng'],
      explain: 'Transaction thuộc về một kết nối. Mượn một client bằng <code>pool.connect()</code> và chạy mọi câu trên đó.',
    },
    {
      q: 'Trong transaction, câu thứ hai lỗi. Gõ COMMIT thì sao?',
      correct: 'Kết quả là ROLLBACK: không câu nào có hiệu lực',
      wrong: ['Câu thứ nhất được giữ, câu thứ hai bị bỏ', 'Postgres thử lại câu thứ hai', 'Transaction bị treo cho tới khi khởi động lại Postgres'],
      explain: 'Sau một lỗi, Postgres từ chối mọi câu cho tới khi ROLLBACK. Đó chính là atomicity.',
    },
    {
      q: 'Vì sao không gửi email xác nhận ở giữa một transaction?',
      correct: 'Email không hoàn tác được, và trong lúc chờ mạng dòng bị khoá',
      wrong: ['Vì transaction không cho gọi hàm async', 'Vì email sẽ gửi hai lần', 'Vì Postgres chặn kết nối mạng'],
      explain: 'Transaction chỉ hoàn tác được dữ liệu trong database. Gửi email sau khi commit.',
    },
    {
      q: 'Trong <code>withTransaction</code>, vì sao <code>release()</code> nằm trong <code>finally</code>?',
      correct: 'Để kết nối luôn được trả về pool, dù thành công hay lỗi',
      wrong: ['Để COMMIT tự chạy', 'Vì <code>finally</code> chạy trước <code>try</code> nên kết nối được chuẩn bị sẵn', 'Để log lỗi'],
      explain: 'Quên trả là rò kết nối: sau vài chục lỗi, pool cạn và mọi request treo.',
    },
    {
      q: 'Chữ I trong ACID nghĩa là gì?',
      correct: 'Isolation: transaction chạy cùng lúc không thấy dữ liệu dở dang của nhau',
      wrong: ['Index: mọi bảng phải có index', 'Integrity: dữ liệu sau mỗi transaction luôn đúng với mọi ràng buộc của bảng', 'Immediate: thay đổi có hiệu lực ngay'],
      explain: 'A là trọn vẹn, C là đúng quy tắc, I là không thấy việc dở của nhau, D là bền khi đã chốt.',
    },
  ],
  'dong-thoi': [
    {
      q: 'Hai request cùng đọc "còn thiếu 300.000" rồi cùng ghi 300.000, cả hai trong transaction ở mức mặc định. Kết quả?',
      correct: 'Cả hai thành công, hoá đơn bị đóng vượt',
      wrong: ['Request thứ hai tự bị ROLLBACK vì đọc trùng dữ liệu', 'Postgres báo deadlock', 'Chỉ request đầu được ghi'],
      explain: 'Ở READ COMMITTED, transaction không chặn được kiểu đọc rồi ghi xen kẽ. Cần khoá dòng.',
    },
    {
      q: '<code>SELECT ... FOR UPDATE</code> làm gì?',
      correct: 'Đọc dòng và khoá nó tới hết transaction, transaction khác muốn khoá phải chờ',
      wrong: ['Cập nhật dòng ngay khi đọc', 'Đọc dòng mà không cần transaction', 'Khoá cả bảng'],
      explain: 'Request thứ hai chờ, rồi đọc lại giá trị mới sau khi request đầu commit.',
    },
    {
      q: 'Node chạy một luồng. Kiểm tra số dư trong JavaScript rồi ghi có an toàn không?',
      correct: 'Không: mỗi <code>await</code> là chỗ request khác chen vào, và có thể có nhiều bản app',
      wrong: ['Có, vì một luồng thì không có race condition', 'Có, nếu dùng <code>const</code>', 'Không, vì JavaScript không so sánh chính xác được các số tiền lớn hơn 2^53'],
      explain: 'Chỗ duy nhất thấy mọi request là database.',
    },
    {
      q: 'Hai transaction khoá nhiều dòng theo thứ tự khác nhau. Nguy cơ gì?',
      correct: 'Deadlock: mỗi bên giữ một khoá và chờ khoá của bên kia',
      wrong: ['Dữ liệu bị nhân đôi', 'Một transaction bị bỏ qua lặng lẽ mà không báo lỗi gì cả', 'Postgres tự gộp hai transaction'],
      explain: 'Postgres phát hiện và huỷ một bên. Khoá theo cùng thứ tự, ví dụ theo id tăng dần, để tránh.',
    },
    {
      q: 'Thêm FOR UPDATE ở endpoint chính. Đã đủ chặn đóng vượt chưa?',
      correct: 'Chỉ khi mọi chỗ ghi khoản đóng đều khoá, nên gom vào một hàm duy nhất',
      wrong: ['Đủ, một chỗ khoá là đủ', 'Chưa, phải khoá cả bảng', 'Đủ, nếu endpoint có xác thực'],
      explain: 'Một đường ghi khác không khoá là một cửa sau. Đó là lý do lệnh đối soát tuần 6 dùng lại <code>recordPayment</code>.',
    },
  ],
  'hoc-phi-api': [
    {
      q: 'Giáo viên A gọi API với id hoá đơn của giáo viên B. Bài khuyên trả gì?',
      correct: '404, như thể hoá đơn không tồn tại',
      wrong: ['403, vì người gọi đã đăng nhập nhưng không có quyền', '200 với dữ liệu rỗng', '401'],
      explain: '403 cho người lạ biết hoá đơn đó có tồn tại. Với dữ liệu của người khác, trả 404.',
    },
    {
      q: 'Disable nút sau khi bấm. Đã đủ chống bấm hai lần chưa?',
      correct: 'Chưa: mạng gửi lại, tab thứ hai hay app khác vẫn gọi API được',
      wrong: ['Đủ, vì người dùng không còn cách nào bấm được nút đó lần thứ hai', 'Đủ, nếu thêm spinner', 'Chưa, phải thêm CAPTCHA'],
      explain: 'Server phải tự nhận ra request trùng bằng idempotency key.',
    },
    {
      q: 'Gói <code>server-only</code> dùng để làm gì?',
      correct: 'Đánh dấu file chỉ chạy trên server, để code database không lọt xuống trình duyệt',
      wrong: ['Tăng tốc code server', 'Tạo pool kết nối', 'Bật HTTPS cho API'],
      explain: 'Import file đó từ một Client Component sẽ báo lỗi lúc build.',
    },
    {
      q: 'Khi chạy <code>next dev</code>, vì sao giữ pool trên <code>globalThis</code>?',
      correct: 'Mỗi lần lưu file, code được tải lại và tạo pool mới, pool cũ vẫn giữ kết nối',
      wrong: ['Vì Next.js cấm biến module', 'Để chia sẻ pool với trình duyệt', 'Để pool chạy nhanh hơn'],
      explain: 'Sau vài chục lần lưu, Postgres báo "too many clients". Giữ một pool qua các lần tải lại.',
    },
    {
      q: 'Test 10 request ghi cùng lúc cho một hoá đơn 700.000, mỗi request 700.000. Kết quả đúng là gì?',
      correct: 'Đúng 1 request thành công, 9 request bị từ chối',
      wrong: ['10 request thành công', 'Cả 10 bị từ chối vì xung đột khoá giữa các request', 'Kết quả ngẫu nhiên tuỳ lần chạy'],
      explain: 'Nhờ <code>FOR UPDATE</code>, request sau chờ rồi thấy hoá đơn đã đủ. Bỏ khoá thì cả 10 thành công, và test đỏ.',
    },
  ],
};
