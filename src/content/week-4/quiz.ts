import type { WeekQuiz } from '../types';

export const quiz: WeekQuiz = {
  'chuan-hoa': [
    {
      q: 'Sổ thu tiền ghi lại số điện thoại phụ huynh ở mọi dòng. Rắc rối nào xảy ra khi phụ huynh đổi số?',
      correct: 'Phải sửa nhiều dòng, sót một dòng là dữ liệu tự mâu thuẫn',
      wrong: ['Không sửa được vì số điện thoại đang là khoá chính của bảng', 'Database tự cập nhật mọi dòng', 'Chỉ cần sửa dòng mới nhất'],
      explain: 'Đó là bất thường khi sửa. Chuẩn hoá ghi số điện thoại đúng một lần trong bảng phụ huynh, các dòng khác chỉ trỏ tới bằng khoá ngoại.',
    },
    {
      q: 'Nói gọn theo bài, 1NF yêu cầu gì?',
      correct: 'Mỗi ô một giá trị',
      wrong: ['Mỗi bảng chỉ một cột', 'Mỗi cột phụ thuộc vào cả khoá', 'Không có cột nào được NULL'],
      explain: '1NF: mỗi ô một giá trị. 2NF: mỗi cột phụ thuộc vào cả khoá. 3NF: không phụ thuộc vào cột không phải khoá.',
    },
    {
      q: '<code>invoices.amount</code> có vẻ lặp lại <code>classes.monthly_fee</code>. Có nên bỏ đi không?',
      correct: 'Không: một bên là học phí hiện tại, một bên là số tiền đã tính cho một tháng',
      wrong: ['Có, vì vi phạm 3NF', 'Có, để tiết kiệm chỗ', 'Không, vì xoá cột cần downtime'],
      explain: 'Đây là phi chuẩn hoá có chủ đích: giữ ảnh chụp số tiền lúc lập hoá đơn. Bỏ đi thì hoá đơn cũ đổi số mỗi khi tăng học phí.',
    },
    {
      q: 'Chuẩn hoá tới mức nào là đủ cho hầu hết sản phẩm?',
      correct: '3NF',
      wrong: ['Càng cao càng tốt, tới 6NF', '1NF', 'Không cần chuẩn hoá nếu có index'],
      explain: 'Tách quá mức làm truy vấn phải nối nhiều bảng mà không bảo vệ thêm được gì.',
    },
    {
      q: 'Vì sao vẽ ERD bằng Mermaid trong repo?',
      correct: 'Để sửa sơ đồ cùng commit với migration, không bị cũ',
      wrong: ['Vì Mermaid tự tạo migration', 'Vì database đọc được Mermaid', 'Để sơ đồ đẹp hơn'],
      explain: 'Sơ đồ không ai cập nhật còn tệ hơn không có. Viết bằng chữ trong repo thì review và sửa được như code.',
    },
  ],
  'khoa-chinh': [
    {
      q: 'Số điện thoại phụ huynh là duy nhất. Có nên dùng làm khoá chính không?',
      correct: 'Không: khoá chính phải không bao giờ đổi, còn số điện thoại thì có thể đổi',
      wrong: ['Có, vì nó duy nhất', 'Có, nếu thêm index', 'Không, vì số điện thoại quá dài'],
      explain: 'Dùng id tự sinh làm khoá chính, đặt UNIQUE trên số điện thoại.',
    },
    {
      q: 'Khoá thay thế là gì?',
      correct: 'Giá trị database tự sinh, không mang nghĩa gì, chỉ để định danh',
      wrong: ['Khoá dự phòng khi khoá chính hỏng', 'Một giá trị có sẵn ngoài đời như ISBN', 'Khoá gồm nhiều cột'],
      explain: 'Ví dụ <code>bigint GENERATED ALWAYS AS IDENTITY</code> hoặc UUID. ISBN, email là khoá tự nhiên.',
    },
    {
      q: 'Dùng UUID làm id có làm dữ liệu an toàn với người ngoài không?',
      correct: 'Không: UUID chỉ làm id khó đoán, an toàn đến từ kiểm tra quyền',
      wrong: ['Có, vì không ai đoán được UUID', 'Có, nếu dùng UUID v7', 'Không, vì UUID luôn bị lộ trong URL nên ai cũng đọc được dữ liệu'],
      explain: 'Id lộ ra không phải lỗi. Thiếu phân quyền ở mọi request mới là lỗi.',
    },
    {
      q: 'Nếu cần UUID làm khoá chính trên PostgreSQL 18, nên dùng loại nào?',
      correct: '<code>uuidv7()</code>, có thời gian ở đầu',
      wrong: ['<code>gen_random_uuid()</code>', 'UUID tự sinh bằng <code>Math.random()</code>', 'Chuỗi số điện thoại'],
      explain: 'UUID ngẫu nhiên (v4) làm index khoá chính bị ghi rải rác. v7 tăng dần theo thời gian nên chèn vào cuối index.',
    },
    {
      q: 'Bảng điểm danh ghi mỗi học sinh có mặt ở mỗi buổi học một lần. Khoá chính hợp lý?',
      correct: 'Khoá ghép (học sinh, buổi học)',
      wrong: ['Chỉ cột học sinh', 'Chỉ cột buổi học', 'Cột ngày điểm danh, vì mỗi ngày chỉ một buổi'],
      explain: 'Cặp hai cột mới định danh duy nhất một dòng, và tự chặn việc điểm danh trùng.',
    },
  ],
  'kieu-du-lieu': [
    {
      q: 'Lưu học phí bằng <code>float8</code> có vấn đề gì?',
      correct: 'Số thực nhị phân không biểu diễn chính xác được nhiều số thập phân, tiền bị lệch',
      wrong: ['float8 không lưu được số lớn hơn 1 triệu', 'float8 chậm hơn bigint mười lần', 'Không có vấn đề gì'],
      explain: 'Ví dụ 0,1 không biểu diễn chính xác. Lưu số nguyên theo đồng bằng <code>bigint</code>, hoặc dùng <code>numeric</code>.',
    },
    {
      q: '<code>timestamptz</code> lưu gì?',
      correct: 'Một thời điểm, đổi về UTC khi lưu, không nhớ múi giờ gốc',
      wrong: ['Thời điểm kèm tên múi giờ gốc', 'Chỉ ngày, không có giờ', 'Chuỗi giờ đúng như người dùng gõ'],
      explain: 'Múi giờ chỉ dùng lúc nhập và lúc hiển thị. Muốn nhớ múi giờ của người dùng thì lưu cột riêng.',
    },
    {
      q: 'Hạn đóng học phí (ngày 5 hằng tháng) nên lưu bằng kiểu nào?',
      correct: '<code>date</code>',
      wrong: ['<code>timestamptz</code>', '<code>text</code>', '<code>bigint</code> giây từ 1970'],
      explain: 'Đây là một ngày trên lịch, không phải một thời điểm. <code>timestamptz</code> dành cho lúc phụ huynh bấm thanh toán.',
    },
    {
      q: 'Trong PostgreSQL, <code>varchar(255)</code> so với <code>text</code> thì sao?',
      correct: 'Lưu như nhau; muốn giới hạn độ dài thì dùng <code>text</code> kèm CHECK',
      wrong: ['varchar(255) nhanh hơn nhiều', 'text không đánh index được', 'text chỉ lưu được 255 ký tự, chuỗi dài hơn phải dùng varchar'],
      explain: 'Con số 255 là thói quen từ database khác. CHECK cho bạn đặt giới hạn có ý nghĩa và đổi được sau.',
    },
    {
      q: 'Khi nào dùng <code>jsonb</code>?',
      correct: 'Cho dữ liệu không có hình dạng cố định',
      wrong: ['Cho mọi cột, để thêm trường mới mà khỏi chạy migration', 'Cho tiền và ngày', 'Cho khoá chính'],
      explain: 'Dữ liệu có hình dạng cố định thì để thành cột, để có kiểu, ràng buộc và khoá ngoại.',
    },
  ],
  migration: [
    {
      q: 'Migration đã chạy trên máy đồng đội, giờ bạn phát hiện nó sai. Làm gì?',
      correct: 'Viết một migration mới để sửa',
      wrong: ['Mở file cũ ra sửa lại', 'Xoá dòng của nó trong <code>schema_migrations</code>', 'Xoá file migration đó'],
      explain: 'Database đã ghi nhận file đó, nên sửa file không có tác dụng ở nơi đã chạy, và các nơi sẽ có schema khác nhau.',
    },
    {
      q: 'Bảng <code>schema_migrations</code> dùng để làm gì?',
      correct: 'Nhớ migration nào đã chạy trên database này',
      wrong: ['Lưu bản sao dữ liệu trước mỗi lần chạy migration', 'Lưu log lỗi của migration', 'Lưu danh sách bảng'],
      explain: 'Nhờ nó mỗi migration chạy đúng một lần trên mỗi database.',
    },
    {
      q: 'Dữ liệu mẫu cho dev nên nằm ở đâu?',
      correct: 'Trong file seed riêng',
      wrong: ['Trong migration để ai chạy cũng có', 'Trong <code>db/schema.sql</code>', 'Trong file test'],
      explain: 'Migration chạy cả trên server thật. Dữ liệu mẫu trong migration sẽ đi thẳng vào production.',
    },
    {
      q: 'Vì sao vẫn viết phần down dù không chạy nó trên server?',
      correct: 'Dùng hằng ngày trên máy khi đang viết migration, và để kiểm up làm đúng',
      wrong: ['Vì dbmate bắt buộc', 'Để tăng tốc migration', 'Down tự chạy khi up lỗi'],
      explain: 'Chạy thử down rồi up lại là cách kiểm tra rằng migration thật sự làm đúng như bạn nghĩ.',
    },
    {
      q: 'Migration của dbmate chạy trong transaction có lợi gì?',
      correct: 'Lỗi giữa chừng thì cả migration được hoàn tác, không để schema nửa vời',
      wrong: ['Migration chạy nhanh hơn', 'Có thể chạy nhiều migration song song', 'Không cần viết phần down'],
      explain: 'Đây là một điểm mạnh của PostgreSQL: hầu hết lệnh đổi schema chạy được trong transaction.',
    },
  ],
  'xoa-du-lieu': [
    {
      q: 'Khoá ngoại không ghi gì về ON DELETE. Xoá dòng cha còn dòng con thì sao?',
      correct: 'Bị chặn, báo lỗi',
      wrong: ['Xoá luôn các dòng con', 'Dòng con có khoá ngoại thành NULL', 'Dòng con bị chuyển sang cha khác'],
      explain: 'Mặc định (NO ACTION, gần như RESTRICT) là an toàn: không cho xoá cha khi còn con.',
    },
    {
      q: 'Vì sao cẩn thận với <code>ON DELETE CASCADE</code>?',
      correct: 'Nó lan theo cả chuỗi khoá ngoại, một lệnh xoá có thể xoá sạch hoá đơn và thanh toán',
      wrong: ['Nó làm database chậm', 'Nó không chạy được trong transaction', 'Nó chỉ xoá một cấp con'],
      explain: 'Chỉ dùng CASCADE khi dòng con vô nghĩa khi thiếu cha. Dữ liệu tiền bạc thì không.',
    },
    {
      q: 'Lớp đã nghỉ có hoá đơn cũ. Nên xử lý thế nào?',
      correct: 'Xoá mềm: ghi <code>archived_at</code>, giữ lịch sử',
      wrong: ['Xoá thật lớp và mọi hoá đơn', 'Đổi tên lớp thành "đã xoá"', 'Chuyển hoá đơn sang một lớp khác rồi xoá lớp cũ'],
      explain: 'Dữ liệu tiền bạc cần tra lại được. Xoá mềm giữ nguyên mọi thứ, chỉ ẩn khỏi danh sách đang dùng.',
    },
    {
      q: 'Bảng có xoá mềm và UNIQUE trên tên lớp. Tạo lại lớp trùng tên lớp đã lưu trữ thì sao?',
      correct: 'Bị chặn, trừ khi dùng index duy nhất một phần <code>WHERE archived_at IS NULL</code>',
      wrong: ['Luôn thành công vì lớp cũ đã lưu trữ', 'Lớp cũ tự bị xoá thật', 'Database tự đổi tên lớp cũ'],
      explain: 'Dòng đã lưu trữ vẫn tính vào UNIQUE thường. Index một phần chỉ áp lên các dòng đang dùng.',
    },
    {
      q: 'Vì sao để trigger đặt <code>updated_at</code> thay vì code ứng dụng?',
      correct: 'Trigger chạy với mọi đường ghi, kể cả UPDATE gõ tay trong psql',
      wrong: ['Trigger nhanh hơn code', 'Vì giờ lấy trong code Node luôn lệch múi giờ so với giờ của database', 'Vì ORM không hỗ trợ cột ngày'],
      explain: 'Code sẽ có chỗ quên. Quy tắc đặt ở database thì không đường ghi nào bỏ qua được.',
    },
  ],
  'doi-schema-an-toan': [
    {
      q: 'Một lệnh <code>ALTER TABLE</code> đang chờ khoá. Các lệnh SELECT đến sau nó thì sao?',
      correct: 'Xếp hàng chờ sau nó',
      wrong: ['Vẫn chạy bình thường vì chỉ đọc', 'Bị huỷ ngay', 'Chạy trước ALTER'],
      explain: 'ALTER cần khoá ACCESS EXCLUSIVE. Trong lúc nó chờ, mọi lệnh đến sau, kể cả đọc, xếp hàng sau nó.',
    },
    {
      q: 'Vì sao nên đặt <code>lock_timeout</code> trước khi đổi schema?',
      correct: 'Thà lệnh thất bại rồi thử lại còn hơn chặn cả app',
      wrong: ['Để lệnh chạy nhanh hơn', 'Để tự động rollback dữ liệu', 'Vì Postgres bắt buộc'],
      explain: 'Không có giới hạn, một ALTER chờ khoá có thể làm mọi request treo theo.',
    },
    {
      q: 'Từ PostgreSQL 11, thêm cột có <code>DEFAULT 0</code> trên bảng lớn thì sao?',
      correct: 'Gần như tức thì, không viết lại bảng',
      wrong: ['Khoá bảng rất lâu để ghi giá trị vào từng dòng', 'Không được phép trên bảng lớn', 'Chỉ nhanh nếu bảng có index'],
      explain: 'Default là hằng số hay <code>now()</code> thì tức thì. Chỉ hàm cho mỗi dòng một giá trị khác nhau mới viết lại bảng.',
    },
    {
      q: 'Muốn đổi tên một cột đang được code dùng. Cách an toàn?',
      correct: 'Thêm cột mới, chuyển code sang, rồi mới bỏ cột cũ',
      wrong: ['<code>RENAME COLUMN</code> rồi deploy code mới ngay', 'Đổi tên lúc nửa đêm', 'Đổi tên trong code trước, database sau'],
      explain: 'Đó là expand và contract: code cũ và mới cùng chạy được ở mỗi bước.',
    },
    {
      q: 'Tạo index trên bảng đang ghi liên tục mà không chặn ghi. Dùng gì?',
      correct: '<code>CREATE INDEX CONCURRENTLY</code>',
      wrong: ['<code>CREATE INDEX</code> trong transaction', '<code>LOCK TABLE</code> trước rồi tạo index', '<code>VACUUM FULL</code>'],
      explain: 'CONCURRENTLY chậm hơn nhưng không chặn ghi. Nó không chạy được trong transaction, nên migration phải tắt transaction.',
    },
  ],
  'hoc-phi-migration': [
    {
      q: 'Tách bảng phụ huynh. Vì sao không gộp tạo bảng, chép dữ liệu và xoá cột cũ vào một migration?',
      correct: 'Mất đường lui, và code cũ đang chạy sẽ lỗi ngay',
      wrong: ['Vì một migration không được dài quá', 'Vì dbmate chỉ cho phép một câu lệnh SQL trong mỗi file', 'Vì chép dữ liệu cần downtime'],
      explain: 'Tách thành expand và contract, có bước kiểm tra dữ liệu ở giữa.',
    },
    {
      q: 'Migration backfill chạy không lỗi. Dữ liệu đã chắc đúng chưa?',
      correct: 'Chưa: một UPDATE nối nhầm điều kiện vẫn chạy không lỗi',
      wrong: ['Rồi, Postgres đã kiểm', 'Rồi, nếu có transaction', 'Chưa, phải chạy lại lần hai'],
      explain: 'Viết câu kiểm tra có kết quả biết trước và chạy nó sau mỗi lần backfill.',
    },
    {
      q: 'Down chạy được trên database trống. Có chắc chạy được trên production không?',
      correct: 'Không: dữ liệu tạo sau migration có thể không hợp lệ với schema cũ',
      wrong: ['Có, cùng một file SQL', 'Có, nếu production cùng phiên bản Postgres', 'Không, vì production không có bảng schema_migrations'],
      explain: 'Trên server thật, sửa sai bằng migration mới thay vì chạy down.',
    },
    {
      q: 'Thứ tự các bước tuần này với bảng phụ huynh là gì?',
      correct: 'Expand (thêm bảng, backfill) rồi mới contract (bỏ cột cũ)',
      wrong: ['Contract trước rồi expand', 'Chỉ cần contract', 'Expand và contract gộp trong cùng một migration cho gọn và nhanh'],
      explain: 'Bỏ cái cũ chỉ khi cái mới đã dùng được và dữ liệu đã kiểm.',
    },
    {
      q: 'Sau khi đổi schema, cần cập nhật những gì cùng commit?',
      correct: 'Seed và ERD',
      wrong: ['Chỉ README', 'Không cần gì thêm', 'Xoá các migration cũ'],
      explain: 'Seed phải khớp schema mới để người khác chạy được. ERD cũ thì gây hiểu nhầm.',
    },
  ],
  'kiem-tra-migration': [
    {
      q: 'Script <code>db:check</code> chạy những bước nào?',
      correct: 'Trên database trống: up, down, up lại, rồi so schema với repo',
      wrong: ['Chỉ chạy up trên database dev', 'Chạy down trên production', 'Chỉ so tên các file migration với danh sách đã chạy trên database dev'],
      explain: 'Vòng up-down-up phải ra cùng một schema, và schema đó phải khớp <code>db/schema.sql</code>.',
    },
    {
      q: '"Migration chạy được trên máy tôi rồi." Vì sao chưa đủ?',
      correct: 'Database của bạn có lịch sử mà nơi khác không có',
      wrong: ['Vì máy khác dùng hệ điều hành khác', 'Vì migration chỉ chạy được một lần trên mỗi máy tính', 'Vì máy bạn không có Docker'],
      explain: 'Chỉ tin migration khi nó chạy được từ database trống, giống lúc đồng đội mới clone repo.',
    },
    {
      q: '<code>db:check</code> xanh. Migration đã an toàn để chạy trên production chưa?',
      correct: 'Chưa: script không kiểm khoá bảng, thời gian chạy hay dữ liệu cũ',
      wrong: ['Rồi, script đã kiểm mọi thứ', 'Rồi, nếu chạy vào ban đêm', 'Chưa, phải chạy script ba lần'],
      explain: 'Script chứng minh đúng về cấu trúc. Khoá và dữ liệu thật vẫn cần người review và chạy thử trên bản sao.',
    },
    {
      q: '<code>set -euo pipefail</code> ở đầu script bash làm gì?',
      correct: 'Dừng ngay ở lỗi đầu tiên, không chạy tiếp như không có gì',
      wrong: ['Chạy script nhanh hơn', 'Ẩn mọi thông báo lỗi để log của script ngắn và gọn gàng hơn', 'Bật chế độ debug'],
      explain: 'Không có nó, một lệnh lỗi giữa chừng vẫn để script đi tiếp và báo xanh.',
    },
    {
      q: 'Script kiểm tra chưa báo lỗi lần nào. Nên làm gì?',
      correct: 'Cố tình làm hỏng một migration để xem script có báo không',
      wrong: ['Không làm gì, script tốt', 'Viết lại script bằng TypeScript', 'Tắt nó vì không có ích'],
      explain: 'Một công cụ kiểm tra chưa từng đỏ có thể là công cụ không kiểm tra gì.',
    },
  ],
};
