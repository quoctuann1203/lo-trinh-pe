import type { WeekQuiz } from '../types';

export const quiz: WeekQuiz = {
  'kiem-thu': [
    {
      q: 'Coverage 100% nói lên điều gì?',
      correct: 'Mọi dòng code đã được chạy qua khi test',
      wrong: ['Code không còn bug nào', 'Mọi kết quả trả về đều đã được kiểm là đúng', 'Test chạy nhanh nhất có thể'],
      explain: 'Coverage chỉ đo dòng nào đã chạy, không đo kết quả có được kiểm hay không. Một test không có <code>expect</code> vẫn làm coverage tăng.',
    },
    {
      q: 'Bạn vừa sửa một bug. Nên làm gì để nó không quay lại?',
      correct: 'Viết một test tái hiện đúng bug đó',
      wrong: ['Ghi chú vào README', 'Tăng coverage lên 100%', 'Thêm một E2E test chạy lại cả trang có bug'],
      explain: 'Test đó chặn regression: lỗi đã sửa mà quay lại thì test đỏ ngay.',
    },
    {
      q: 'Với quy tắc "giảm giá khi có từ 3 anh chị em", giá trị nào nên có trong test ranh giới?',
      correct: '2 và 3',
      wrong: ['Chỉ 3', '0 và 100', 'Chỉ 10'],
      explain: 'Lỗi hay nằm ở mép quy tắc: dùng <code>&gt;</code> thay vì <code>&gt;=</code>. Test ngay dưới và đúng giới hạn bắt được loại lỗi đó.',
    },
    {
      q: 'Vì sao không nên dựa nhiều vào E2E test?',
      correct: 'Chúng chậm và hay hỏng vặt, nên chỉ dùng cho vài luồng quan trọng',
      wrong: ['Chúng không kiểm được giao diện', 'Chúng không chạy được trên CI', 'Chúng chỉ test được một hàm'],
      explain: 'Phần lớn test nên là unit và integration. E2E để dành cho những luồng sống còn như thu tiền.',
    },
    {
      q: 'TDD là gì?',
      correct: 'Viết test trước, thấy nó đỏ, rồi mới viết code cho nó xanh',
      wrong: ['Viết code xong rồi viết test cho đủ coverage', 'Chỉ test bằng tay trên trình duyệt', 'Để AI viết toàn bộ test'],
      explain: 'Thấy test đỏ trước chứng minh test thật sự kiểm tra điều bạn nghĩ.',
    },
  ],
  vitest: [
    {
      q: 'So hai object có cùng nội dung, dùng matcher nào?',
      correct: '<code>toEqual</code>',
      wrong: ['<code>toBe</code>', '<code>toBeTruthy</code>', '<code>toContain</code>'],
      explain: '<code>toBe</code> so địa chỉ trong bộ nhớ, hai object khác nhau dù cùng nội dung vẫn đỏ. <code>toEqual</code> so từng trường.',
    },
    {
      q: 'Kiểm tra <code>f(-1)</code> ném lỗi. Cách viết nào đúng?',
      correct: '<code>expect(() =&gt; f(-1)).toThrow()</code>',
      wrong: ['<code>expect(f(-1)).toThrow()</code>', '<code>await expect(f(-1)).toThrowError()</code>', '<code>expect(f(-1)).rejects</code>'],
      explain: 'Viết <code>f(-1)</code> trực tiếp thì nó ném lỗi trước khi <code>expect</code> kịp bắt. Phải bọc trong một hàm để Vitest tự gọi.',
    },
    {
      q: 'Khi nào nên dùng mock?',
      correct: 'Cho những gì đi ra ngoài hoặc không kiểm soát được, như gửi tin nhắn hay giờ hệ thống',
      wrong: ['Cho mọi hàm để test chạy nhanh', 'Cho chính hàm đang được test', 'Không bao giờ, mock luôn là xấu'],
      explain: 'Mock quá nhiều thì bạn chỉ còn test các mock. Chỉ thay những phụ thuộc chậm, tốn tiền hoặc không lặp lại được.',
    },
    {
      q: 'Hàm tính học phí phụ thuộc ngày hôm nay. Làm sao để test không đổi kết quả theo ngày chạy?',
      correct: 'Dùng fake timers và đặt giờ hệ thống bằng <code>vi.setSystemTime</code>',
      wrong: ['Chỉ chạy test vào ngày đầu tháng', 'Bỏ qua test đó trên CI', 'Thêm <code>retry</code> cho test'],
      explain: 'Giả lập thời gian làm test xác định: chạy ngày nào cũng ra cùng kết quả.',
    },
    {
      q: '<code>beforeEach</code> dùng để làm gì?',
      correct: 'Chạy đoạn chuẩn bị trước mỗi test, ví dụ reset dữ liệu',
      wrong: ['Chạy một lần trước cả file', 'Chạy sau khi mọi test đã xong', 'Chạy sau mỗi test để dọn dẹp mọi dữ liệu mà test đó vừa tạo ra'],
      explain: 'Mỗi test bắt đầu sạch, không phụ thuộc thứ tự chạy. <code>beforeAll</code> mới là chạy một lần cho cả file.',
    },
  ],
  'chon-ma': [
    {
      q: 'Request không có token. Trả mã nào?',
      correct: '401',
      wrong: ['403', '400', '404'],
      explain: '401 là chưa xác thực được bạn là ai, dù cái tên "Unauthorized" gây nhầm. 403 là đã biết bạn là ai nhưng không có quyền.',
    },
    {
      q: 'Tạo sách với ISBN đã tồn tại. Trả mã nào?',
      correct: '409',
      wrong: ['400', '422', '500'],
      explain: 'Dữ liệu tự nó đúng, chỉ xung đột với thứ đã có. Đó là 409 Conflict.',
    },
    {
      q: 'Handler gặp một lỗi bất ngờ do bug trong code. Trả mã nào?',
      correct: '500',
      wrong: ['400', '422', '200 kèm thông báo lỗi'],
      explain: 'Trả 4xx cho bug của server là đổ lỗi cho client, và client sẽ không bao giờ thử lại. Lỗi bất ngờ là 500, kèm log để bạn sửa.',
    },
    {
      q: 'Thứ tự câu hỏi trong cây quyết định mã trạng thái là gì?',
      correct: 'Xác thực, phân quyền, đọc body, validate, tìm dữ liệu, xung đột',
      wrong: ['Validate, xác thực, tìm dữ liệu, phân quyền', 'Tìm dữ liệu, xác thực, validate, xung đột', 'Xung đột, validate, xác thực, phân quyền'],
      explain: 'Hỏi theo đúng thứ tự request đi qua server. Câu đầu tiên trả lời "sai" quyết định mã: 401, 403, 400, 422, 404, 409.',
    },
    {
      q: 'Body là JSON hợp lệ nhưng giá bán là số âm. Mã phù hợp theo bài là gì?',
      correct: '422',
      wrong: ['400', '409', '404'],
      explain: 'Đọc được body nhưng dữ liệu vi phạm quy tắc là 422. JSON hỏng, không đọc được mới là 400.',
    },
  ],
  'xac-thuc': [
    {
      q: 'Xác thực và phân quyền khác nhau thế nào?',
      correct: 'Xác thực: bạn là ai. Phân quyền: bạn được làm gì',
      wrong: ['Xác thực cho web, phân quyền cho mobile', 'Hai từ chỉ cùng một việc', 'Xác thực chạy ở front-end, còn phân quyền chạy ở server'],
      explain: 'Như bảo vệ cổng kiểm thẻ (xác thực) và cửa phòng kế toán chỉ mở cho người phòng đó (phân quyền).',
    },
    {
      q: 'Giáo viên A đã đăng nhập và gọi <code>GET /classes/7</code>, lớp 7 của giáo viên B. Nên trả gì?',
      correct: '403, hoặc 404 để giấu việc lớp đó tồn tại',
      wrong: ['200, vì A đã đăng nhập', '401', '500'],
      explain: 'Đăng nhập chỉ trả lời "bạn là ai". Mỗi truy vấn vẫn phải kiểm dữ liệu đó có phải của người gọi không.',
    },
    {
      q: 'Vì sao không gửi token qua query string <code>?token=...</code>?',
      correct: 'URL bị ghi vào log, lịch sử trình duyệt và header Referer',
      wrong: ['Query string không chứa được ký tự đặc biệt có trong token', 'Server không đọc được query string', 'Token trong URL làm request chậm hơn'],
      explain: 'Bí mật trong URL rò ra nhiều chỗ. Đặt nó trong header <code>Authorization</code>.',
    },
    {
      q: 'Ẩn nút Xoá trên giao diện với người không có quyền. Như vậy đã đủ chưa?',
      correct: 'Chưa: ai cũng gọi thẳng API được, phân quyền phải ở server',
      wrong: ['Đủ, người dùng không thấy nút thì không xoá được', 'Đủ, nếu thêm CAPTCHA', 'Chưa, cần ẩn cả trang'],
      explain: 'Giao diện chỉ là một client. curl hay Postman bỏ qua mọi nút bấm.',
    },
    {
      q: 'API key của dịch vụ gửi tin nhắn nên để ở đâu?',
      correct: 'Biến môi trường, file <code>.env</code> không đưa lên Git',
      wrong: ['Hằng số trong code', 'Trong README cho dễ tìm', 'Trong localStorage của trình duyệt để front-end tự gửi'],
      explain: 'Bí mật trong code là bí mật trên GitHub. Biến môi trường giữ nó ngoài lịch sử Git.',
    },
  ],
  'test-api': [
    {
      q: 'Trong test Hono, <code>app.request()</code> làm gì?',
      correct: 'Gửi một request vào app ngay trong test, không cần mở server',
      wrong: ['Mở một server thật ở cổng 3000 rồi gọi vào bằng fetch như curl', 'Chỉ kiểm cú pháp của route', 'Gọi API thật trên mạng'],
      explain: 'Nó trả về một Response như <code>fetch</code>, nhưng không qua mạng, nên test nhanh và không xung đột cổng.',
    },
    {
      q: 'Vì sao không dùng chung một cuốn sách tạo sẵn cho mọi test?',
      correct: 'Test này sửa sách thì test kia hỏng theo, tuỳ thứ tự chạy',
      wrong: ['Vì tạo sách tốn nhiều bộ nhớ', 'Vì Vitest không cho dùng biến chung', 'Vì ISBN sẽ bị trùng với database thật'],
      explain: 'Reset kho trong <code>beforeEach</code>, mỗi test tự tạo dữ liệu của nó.',
    },
    {
      q: 'Hai lỗi khác nhau cùng trả 422. Test nên kiểm gì thêm?',
      correct: 'Phần body như <code>error.code</code> và trường bị lỗi',
      wrong: ['Thời gian phản hồi', 'Không cần gì thêm, mã trạng thái đã nói đủ mọi thứ', 'Header <code>Date</code>'],
      explain: 'Chỉ kiểm mã thì test xanh ngay cả khi API trả nhầm lỗi này thành lỗi kia.',
    },
    {
      q: 'Bộ test xanh hết. Cách nào cho biết test có thật sự kiểm tra gì không?',
      correct: 'Cố tình làm hỏng code và xem test có đỏ không',
      wrong: ['Chạy test thêm một lần nữa', 'Đếm số dòng của file test', 'Xem test chạy nhanh hay chậm'],
      explain: 'Đó là mutation testing làm tay. Test chưa từng đỏ có thể là test không kiểm tra gì cả.',
    },
    {
      q: 'Fixture trong test là gì?',
      correct: 'Dữ liệu mẫu dùng lại trong nhiều test',
      wrong: ['Một loại assertion', 'Lỗi xảy ra khi hai test chạy song song cùng sửa dữ liệu', 'Báo cáo coverage'],
      explain: 'Ví dụ một cuốn sách hợp lệ. Mỗi test lấy fixture rồi sửa đúng phần nó cần.',
    },
  ],
  'tong-hop-phong-van': [
    {
      q: '8 trên 10 người nói "chắc chắn sẽ dùng". Kết luận nào đúng?',
      correct: 'Chưa đủ: "sẽ dùng" là giả định, hãy đếm số người đã chuyển cọc',
      wrong: ['Thành công, 80% là rất cao', 'Thất bại, vì 2 người không đồng ý', 'Nên phỏng vấn thêm cho tới khi đủ 10/10'],
      explain: 'Tin hành động hơn lời nói. Lời hứa về tương lai không tốn gì.',
    },
    {
      q: 'Khi nào nên viết ghi chép phỏng vấn?',
      correct: 'Ngay sau mỗi cuộc, khoảng 5 phút',
      wrong: ['Tối về viết một lượt cho tất cả các cuộc', 'Cuối tuần khi đã đủ 10 cuộc', 'Chỉ khi cuộc nói chuyện thú vị'],
      explain: 'Để lâu, trí nhớ tự sửa câu chữ cho hợp với điều bạn muốn tin.',
    },
    {
      q: 'Có một người rất nhiệt tình đề xuất nhiều tính năng. Nên làm gì?',
      correct: 'Xem có người khác cùng nỗi đau không trước khi xây theo',
      wrong: ['Xây đúng theo ý người đó', 'Bỏ qua ý kiến đó vì người nhiệt tình thường hay nói quá lên', 'Mời người đó làm đồng sáng lập'],
      explain: 'Một người là một câu chuyện. Mẫu lặp lại ở nhiều người mới là tín hiệu.',
    },
    {
      q: 'Vì sao nên ghi nguyên văn lời người được phỏng vấn?',
      correct: 'Tóm tắt theo ý mình dễ bóp méo điều họ thật sự nói',
      wrong: ['Để dùng làm quảng cáo', 'Vì luật yêu cầu', 'Để bài viết dài hơn'],
      explain: 'Nguyên văn giữ được sắc thái và cho phép người khác đọc lại mà không qua lăng kính của bạn.',
    },
    {
      q: 'Tín hiệu giá đáng tin nhất đến từ đâu?',
      correct: 'Số tiền họ đang trả cho công cụ khác, hoặc đã chuyển cọc',
      wrong: ['Câu trả lời của họ cho câu hỏi "bạn sẽ trả bao nhiêu mỗi tháng?"', 'Giá của đối thủ lớn nhất', 'Mức giá bạn cần để có lãi'],
      explain: 'Tín hiệu giá lấy từ hành động, không từ dự đoán của người được hỏi.',
    },
  ],
  'quyet-dinh': [
    {
      q: 'Luật viết từ tuần 1 là từ 5 người chuyển cọc thì làm tiếp. Có 4 người cọc và 1 người hứa miệng. Làm gì?',
      correct: 'Áp đúng luật: chưa đủ 5, không tính lời hứa miệng',
      wrong: ['Tính luôn người hứa miệng cho đủ 5, vì họ đã hứa rõ ràng', 'Nới luật xuống 4 vì gần đủ', 'Bỏ luật, làm theo cảm giác'],
      explain: 'Luật viết trước là để chống đúng khoảnh khắc này. Muốn đổi luật thì đổi cho lần sau, ghi rõ lý do.',
    },
    {
      q: '"Dời cột gôn" nghĩa là gì?',
      correct: 'Thấy kết quả rồi mới nới tiêu chí cho vừa ý mình',
      wrong: ['Đổi ý tưởng sản phẩm', 'Hoàn tiền cho người đã cọc', 'Tăng giá gói dùng sớm'],
      explain: 'Như trọng tài sửa luật việt vị giữa trận vì đội nhà đang thua.',
    },
    {
      q: 'ADR là gì?',
      correct: 'File ngắn ghi bối cảnh, quyết định và hệ quả, lưu cùng code',
      wrong: ['Một loại test tự động', 'Bản thiết kế giao diện', 'Hợp đồng với khách hàng'],
      explain: 'Architecture Decision Record giúp ba tháng sau bạn và người khác hiểu vì sao đã chọn như vậy.',
    },
    {
      q: 'Quyết định đổi ý tưởng. Với những người đã chuyển cọc thì sao?',
      correct: 'Hoàn tiền ngay',
      wrong: ['Giữ tiền cho ý tưởng mới', 'Chờ họ hỏi rồi mới hoàn', 'Đổi tiền cọc thành phí tư vấn'],
      explain: 'Tiền cọc đi kèm lời hứa hoàn tiền. Giữ lời là giữ uy tín cho lần sau.',
    },
    {
      q: 'Đổi ý tưởng sau 2 tuần có phải là phí công?',
      correct: 'Không: 2 tuần đó cứu bạn khỏi vài tháng xây thứ không ai trả tiền',
      wrong: ['Có, nên tiếp tục để không phí công', 'Có, nhưng chỉ phí một nửa', 'Không, vì toàn bộ code đã viết đều dùng lại được nguyên cho ý tưởng mới'],
      explain: 'Bạn còn có 10 cuộc trò chuyện về một vấn đề thật, là nền cho ý tưởng tiếp theo.',
    },
  ],
  'khoi-tao-repo': [
    {
      q: 'Lỡ commit file <code>.env</code>, rồi xoá nó ở commit sau. Đã an toàn chưa?',
      correct: 'Chưa: nó vẫn nằm trong lịch sử Git, phải đổi ngay khoá bị lộ',
      wrong: ['Rồi, commit sau đã xoá nó', 'Rồi, nếu repo để private', 'Chỉ cần <code>git commit --amend</code> là xong'],
      explain: 'Ai có quyền đọc repo đều xem được commit cũ. Khoá đã lộ phải coi như mất.',
    },
    {
      q: 'npm báo lỗi <code>ERESOLVE</code> khi cài gói. Nên làm gì?',
      correct: 'Đọc lỗi và nâng đúng gói được nhắc tới',
      wrong: ['Thêm <code>--force</code> cho xong', 'Xoá <code>package-lock.json</code> và <code>node_modules</code> rồi cài lại', 'Hạ Node xuống phiên bản cũ hơn'],
      explain: '<code>--force</code> cài cả những phiên bản không hợp nhau, lỗi chỉ dời sang lúc chạy.',
    },
    {
      q: 'Logic tính tiền nên đặt ở đâu trong project Next.js?',
      correct: 'Hàm thuần trong <code>lib/domain</code>, tách khỏi page',
      wrong: ['Ngay trong file page, cạnh phần giao diện cho nhanh', 'Trong file CSS', 'Trong <code>next.config.ts</code>'],
      explain: 'Page async khó test. Hàm thuần test được trong vài mili-giây.',
    },
    {
      q: 'Xem video Next.js 13 để học Next.js 16. Cần cẩn thận gì?',
      correct: 'Next.js 16 đổi nhiều API, nên tin tài liệu trong <code>node_modules/next/dist/docs</code>',
      wrong: ['Không cần cẩn thận, API giữ nguyên', 'Phải gỡ Next.js 16 để cài bản 13', 'Chỉ khác ở cách đặt tên file CSS'],
      explain: 'Ví dụ <code>params</code> giờ là Promise. Tài liệu đi kèm đúng phiên bản bạn đã cài.',
    },
    {
      q: 'CI làm gì cho repo?',
      correct: 'Tự chạy test mỗi lần bạn đẩy code lên',
      wrong: ['Tự viết test cho bạn', 'Tự sửa lỗi lint', 'Sao lưu repo sang một máy chủ khác mỗi đêm'],
      explain: 'Continuous Integration bắt lỗi trước khi nó vào nhánh chính, kể cả khi bạn quên chạy test ở máy.',
    },
  ],
};
