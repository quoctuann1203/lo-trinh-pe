import type { WeekQuiz } from '../types';

export const quiz: WeekQuiz = {
  node: [
    {
      q: 'Node.js là gì?',
      correct: 'Một runtime chạy JavaScript ngoài trình duyệt',
      wrong: ['Một framework để viết API, giống Express hay Hono', 'Một phiên bản mới của ngôn ngữ JavaScript', 'Một trình duyệt không có giao diện'],
      explain: 'Node là runtime: nó dùng V8 để chạy code JS, và libuv để làm việc với file, mạng, hẹn giờ. Express hay Hono là framework chạy trên Node.',
    },
    {
      q: 'Vì sao một server Node chạy JS trên một luồng vẫn phục vụ được nhiều người cùng lúc?',
      correct: 'Nó không ngồi chờ I/O: trong lúc chờ đĩa hay mạng, luồng JS làm việc khác',
      wrong: ['Mỗi request được Node tạo một luồng JS riêng', 'Node tự chia code ra nhiều CPU', 'Mọi hàm <code>async</code> chạy trên luồng phụ'],
      explain: 'Như người phục vụ quán phở không đứng chờ bếp. Việc chờ I/O được giao cho hệ điều hành và libuv, còn luồng JS đi xử lý request khác.',
    },
    {
      q: 'Bạn bọc một vòng lặp tính toán nặng trong hàm <code>async</code>. Server còn bị chặn không?',
      correct: 'Có, code tính toán vẫn chạy trên luồng chính',
      wrong: ['Không, <code>async</code> đẩy nó sang luồng khác', 'Không, miễn là có <code>await</code> ở dòng đầu', 'Chỉ chặn request của cùng một người dùng'],
      explain: '<code>async</code> chỉ đổi kiểu trả về thành Promise. Tính toán nặng cần đẩy ra <code>worker_threads</code> hoặc một hàng đợi riêng.',
    },
    {
      q: '<code>await</code> trong một handler ảnh hưởng tới các request khác thế nào?',
      correct: 'Không ảnh hưởng: nó chỉ tạm dừng hàm chứa nó',
      wrong: ['Làm đứng cả server cho tới khi xong', 'Làm mọi request khác phải đứng chờ cho tới khi nó xong', 'Buộc các request khác xếp hàng sau nó'],
      explain: 'Trong lúc hàm đó chờ, event loop vẫn chạy các callback khác. Chặn server là code đồng bộ chạy lâu, không phải <code>await</code>.',
    },
    {
      q: 'Thành phần nào của Node lo việc I/O bất đồng bộ và event loop?',
      correct: 'libuv',
      wrong: ['V8', 'npm', 'TypeScript'],
      explain: 'V8 chạy code JS. libuv là thư viện C lo đọc ghi file, mạng, hẹn giờ và vòng lặp sự kiện.',
    },
  ],
  'event-loop': [
    {
      q: 'Đoạn này in ra theo thứ tự nào? <code>setTimeout(() =&gt; log(\'A\'), 0); Promise.resolve().then(() =&gt; log(\'B\')); log(\'C\');</code>',
      correct: 'C, B, A',
      wrong: ['A, B, C', 'C, A, B', 'B, C, A'],
      explain: 'Code đồng bộ chạy trước (C), rồi tới microtask (<code>.then</code>: B), rồi mới tới macrotask ở pha timers (A).',
    },
    {
      q: '<code>setTimeout(fn, 0)</code> chạy khi nào?',
      correct: 'Sớm nhất ở pha timers, sau code đồng bộ và mọi microtask',
      wrong: ['Ngay lập tức, trước cả dòng code đồng bộ tiếp theo trong hàm', 'Đúng 0 mili-giây sau, trên một luồng khác', 'Sau khi mọi request đang chờ đã xong'],
      explain: 'Số 0 chỉ là thời gian chờ tối thiểu. Callback vẫn phải đợi call stack rỗng và microtask chạy hết.',
    },
    {
      q: 'Hàm truyền vào <code>new Promise((resolve) =&gt; { ... })</code> chạy khi nào?',
      correct: 'Đồng bộ, ngay lúc tạo Promise',
      wrong: ['Ở vòng event loop sau', 'Trên một luồng khác', 'Chỉ khi có người gọi <code>.then</code> lần đầu'],
      explain: 'Chỉ các callback <code>.then</code> mới chạy sau, dưới dạng microtask. Phần thân của executor chạy ngay.',
    },
    {
      q: '<code>process.nextTick(fn)</code> chạy khi nào so với <code>setImmediate(fn)</code>?',
      correct: '<code>nextTick</code> chạy ngay sau thao tác hiện tại, trước cả <code>setImmediate</code>',
      wrong: ['<code>nextTick</code> chạy ở vòng event loop sau, như tên của nó', 'Hai hàm luôn chạy cùng lúc', '<code>setImmediate</code> luôn chạy trước'],
      explain: 'Cái tên gây nhầm: <code>nextTick</code> thuộc nhóm microtask, chạy trước mọi macrotask. <code>setImmediate</code> chạy ở pha check của vòng hiện tại hoặc vòng sau.',
    },
    {
      q: 'Dấu hiệu nào cho thấy event loop đang bị chặn?',
      correct: 'Độ trễ event loop tăng cao, mọi request cùng chậm một lúc',
      wrong: ['CPU luôn ở mức 0%', 'Chỉ request đầu tiên bị chậm', 'Số kết nối tới database tăng gấp đôi'],
      explain: 'Khi một callback chạy lâu, event loop không lấy được việc khác. Đo độ trễ event loop (ví dụ bằng <code>monitorEventLoopDelay</code>) để thấy điều đó.',
    },
  ],
  promise: [
    {
      q: 'Một Promise có thể ở những trạng thái nào?',
      correct: 'pending, rồi fulfilled hoặc rejected, chỉ một lần',
      wrong: ['pending, running, done', 'fulfilled và rejected có thể đổi qua lại nhiều lần', 'waiting, success, error, cancelled'],
      explain: 'Promise bắt đầu ở pending và chuyển sang fulfilled (có giá trị) hoặc rejected (có lý do) đúng một lần, sau đó không đổi nữa.',
    },
    {
      q: '<code>arr.forEach(async (x) =&gt; await save(x))</code> rồi in "xong". Chuyện gì xảy ra?',
      correct: '"xong" in ra trước khi các lần lưu kết thúc',
      wrong: ['forEach chờ từng lần lưu xong rồi mới chạy tiếp', 'Code báo lỗi cú pháp', 'Mọi lần lưu chạy tuần tự rồi mới in "xong"'],
      explain: 'forEach không chờ Promise mà hàm callback trả về. Dùng <code>for...of</code> với <code>await</code>, hoặc <code>await Promise.all(arr.map(save))</code>.',
    },
    {
      q: 'Thêm chữ <code>async</code> trước một hàm có tác dụng gì?',
      correct: 'Hàm luôn trả về một Promise và được dùng <code>await</code> bên trong',
      wrong: ['Hàm chạy trên luồng riêng', 'Hàm chạy nhanh hơn', 'Hàm không bao giờ ném lỗi'],
      explain: '<code>async</code> không thay đổi tốc độ hay luồng. Nó bọc giá trị trả về vào Promise và cho phép <code>await</code>.',
    },
    {
      q: 'Hai việc gọi API độc lập, mỗi việc 1 giây. Cách nào xong trong khoảng 1 giây?',
      correct: '<code>await Promise.all([a(), b()])</code>',
      wrong: ['<code>await a(); await b();</code>', '<code>[a, b].forEach(async (f) =&gt; await f())</code>', '<code>await a().then(b)</code>'],
      explain: 'Cả hai việc bắt đầu ngay khi gọi <code>a()</code> và <code>b()</code>, <code>Promise.all</code> chờ chúng cùng lúc. Viết hai <code>await</code> liên tiếp là chờ tuần tự, khoảng 2 giây.',
    },
    {
      q: 'Bạn cần chờ mọi việc kết thúc, kể cả việc thất bại, để báo cáo từng cái. Dùng hàm nào?',
      correct: '<code>Promise.allSettled</code>',
      wrong: ['<code>Promise.all</code>', '<code>Promise.race</code>', '<code>Promise.any</code>'],
      explain: '<code>Promise.all</code> reject ngay khi một việc lỗi. <code>allSettled</code> chờ tất cả và trả về trạng thái từng việc.',
    },
  ],
  loi: [
    {
      q: 'Trong Node, một Promise bị reject mà không ai bắt thì sao?',
      correct: 'Từ Node 15, process thoát, server tắt',
      wrong: ['Lỗi bị bỏ qua, server chạy tiếp', 'Node tự thử lại Promise đó', 'Chỉ request đó trả 500, mọi thứ khác bình thường'],
      explain: 'Mặc định Node coi unhandled rejection là lỗi nghiêm trọng và thoát. Lỗi phải đi tới một chỗ bắt, như <code>app.onError</code>.',
    },
    {
      q: 'Đoạn <code>catch (e) { console.log(e) }</code> trong một handler có vấn đề gì?',
      correct: 'Giấu lỗi: request chạy tiếp với dữ liệu hỏng hoặc client chờ mãi',
      wrong: ['<code>console.log</code> không in được Error', 'Nó làm server tắt ngay', 'Không có vấn đề gì, lỗi đã được ghi lại'],
      explain: 'Catch mà không biết xử lý gì là giấu lỗi. Để lỗi nổi lên chỗ xử lý chung, nơi biến nó thành response đúng và ghi log.',
    },
    {
      q: 'Người dùng gửi ISBN sai định dạng. Đây là loại lỗi gì và trả mã nào?',
      correct: 'Lỗi vận hành, trả 4xx',
      wrong: ['Lỗi lập trình, trả 500', 'Lỗi vận hành, trả 500', 'Lỗi lập trình, tắt server'],
      explain: 'Lỗi vận hành là thứ có thể đoán trước (input sai, hết thời gian chờ) và có cách trả lời đúng. Lỗi lập trình là bug: lúc chạy trả 500, ghi log, rồi sửa code.',
    },
    {
      q: 'Server nhận tín hiệu SIGTERM khi deploy bản mới. Nên làm gì?',
      correct: 'Ngừng nhận request mới, chờ request đang chạy xong, rồi mới thoát',
      wrong: ['Thoát ngay lập tức bằng <code>process.exit(0)</code>', 'Bỏ qua tín hiệu, tiếp tục chạy', 'Khởi động lại chính nó'],
      explain: 'Tắt an toàn (graceful shutdown) để người dùng đang chờ không nhận lỗi giữa chừng và kết nối database được đóng đàng hoàng.',
    },
    {
      q: 'Vì sao với lỗi lập trình, để process sập rồi khởi động lại có khi an toàn hơn?',
      correct: 'Trạng thái trong bộ nhớ có thể đã hỏng, chạy tiếp dễ gây sai dữ liệu',
      wrong: ['Vì khởi động lại làm server nhanh hơn', 'Vì Node không cho bắt lỗi lập trình', 'Vì log lỗi chỉ được ghi ra đĩa khi process thoát hẳn, không phải lúc đang chạy'],
      explain: 'Một bug không lường trước có thể để lại biến toàn cục, kết nối hay cache ở trạng thái sai. Khởi động lại sạch sẽ hơn chạy tiếp với thứ không ai hiểu.',
    },
  ],
  http: [
    {
      q: 'Request tạo sách có body sai định dạng. Mã trạng thái nào hợp lý nhất?',
      correct: '400 hoặc 422',
      wrong: ['200 kèm <code>{ success: false }</code>', '500', '404'],
      explain: '4xx là lỗi do bên gửi. Trả 200 kèm cờ lỗi làm cache, công cụ theo dõi lỗi và cơ chế thử lại tưởng là thành công.',
    },
    {
      q: 'PUT và PATCH khác nhau thế nào?',
      correct: 'PUT thay toàn bộ tài nguyên, PATCH chỉ đổi các trường được gửi',
      wrong: ['PUT tạo mới, PATCH sửa', 'Hai method giống hệt nhau', 'PATCH chỉ dùng được với body JSON, còn PUT nhận được mọi định dạng'],
      explain: 'Với PUT, trường nào không gửi sẽ mất. PATCH cập nhật một phần.',
    },
    {
      q: 'URL <code>/books/999</code> đúng dạng nhưng không có sách id 999. Trả mã nào?',
      correct: '404',
      wrong: ['400', '204', '500'],
      explain: '404 không chỉ dành cho URL gõ sai. Tài nguyên không tồn tại cũng là 404.',
    },
    {
      q: '"Idempotent" nghĩa là gì?',
      correct: 'Gọi 1 lần hay 10 lần thì trạng thái server cuối cùng như nhau',
      wrong: ['Method chỉ đọc, không đổi gì', 'Request không cần đăng nhập', 'Response luôn giống nhau từng byte'],
      explain: 'GET, PUT, DELETE là idempotent. POST thì không, nên thanh toán cần <code>Idempotency-Key</code> để bấm hai lần không thu tiền hai lần.',
    },
    {
      q: 'HTTP "không lưu trạng thái" (stateless) nghĩa là gì?',
      correct: 'Mỗi request phải tự mang đủ thông tin, server không nhớ request trước',
      wrong: ['Server không được dùng database', 'Response không có header', 'Không thể đăng nhập qua HTTP'],
      explain: 'Đó là lý do mỗi request gửi kèm token đăng nhập. Dữ liệu lâu dài nằm ở database, không nằm trong "trí nhớ" của kết nối.',
    },
  ],
  zod: [
    {
      q: 'Đã có TypeScript, vì sao vẫn cần validate body bằng zod?',
      correct: 'Kiểu bị xoá khi chạy, <code>body as Book</code> chỉ là lời hứa với trình biên dịch',
      wrong: ['Vì TypeScript không kiểm được chuỗi', 'Vì zod nhanh hơn TypeScript', 'Không cần, TypeScript sinh code kiểm tra kiểu và chạy nó cùng với server'],
      explain: 'Dữ liệu từ bên ngoài luôn là <code>unknown</code> lúc chạy. Chỉ kiểm tra thật ở server mới chặn được dữ liệu sai.',
    },
    {
      q: '<code>z.coerce.boolean()</code> đọc query <code>?paid=false</code> thành gì?',
      correct: '<code>true</code>',
      wrong: ['<code>false</code>', 'Lỗi validate', '<code>undefined</code>'],
      explain: 'Nó dùng <code>Boolean(x)</code>, và chuỗi <code>\'false\'</code> không rỗng nên là <code>true</code>. Dùng <code>z.stringbool()</code>.',
    },
    {
      q: 'Mass assignment là gì?',
      correct: 'Server ghi nguyên object client gửi, để client tự đặt trường như <code>role</code>',
      wrong: ['Gửi nhiều request cùng lúc để làm sập server', 'Gán một giá trị cho nhiều biến cùng lúc', 'Cập nhật nhiều dòng bằng một câu SQL'],
      explain: 'zod bỏ trường lạ mặc định, nên chỉ những trường bạn khai báo đi tới database.',
    },
    {
      q: '<code>parse</code> và <code>safeParse</code> khác nhau thế nào?',
      correct: '<code>parse</code> ném ZodError khi sai, <code>safeParse</code> trả <code>{ success, error }</code>',
      wrong: ['<code>safeParse</code> bỏ qua mọi lỗi', '<code>parse</code> chỉ chạy được lúc build', '<code>safeParse</code> không sinh được kiểu TypeScript nên phải tự khai báo kiểu riêng'],
      explain: 'Cả hai kiểm cùng một schema. <code>safeParse</code> tiện khi bạn muốn tự quyết trả lỗi gì mà không cần try/catch.',
    },
    {
      q: 'Vì sao validate biến môi trường ngay khi server khởi động?',
      correct: 'Thiếu cấu hình thì sập ngay lúc deploy, không phải lúc người dùng đầu tiên gọi',
      wrong: ['Vì biến môi trường đổi liên tục', 'Vì zod không chạy được trong handler', 'Để biến môi trường thành kiểu số'],
      explain: 'Lỗi cấu hình bị phát hiện sớm, ở đúng chỗ, với thông báo rõ ràng. Muộn hơn thì thành lỗi 500 khó hiểu.',
    },
  ],
  hono: [
    {
      q: 'Trong Hono, code đứng sau <code>await next()</code> trong một middleware chạy khi nào?',
      correct: 'Sau khi handler đã chạy xong, trên đường response đi ra',
      wrong: ['Không bao giờ chạy', 'Trước handler', 'Song song với handler'],
      explain: 'Request đi vào qua từng middleware tới handler, response đi ra theo chiều ngược lại. Nhờ vậy middleware đo được thời gian hay sửa được response.',
    },
    {
      q: 'Middleware kiểm tra đăng nhập phải đặt ở đâu?',
      correct: 'Trước các route nó bảo vệ',
      wrong: ['Sau mọi route', 'Ở đâu cũng được, Hono tự sắp xếp', 'Trong từng handler'],
      explain: 'Middleware chạy theo thứ tự khai báo. Đặt sau route thì route đã trả lời trước khi ai đó kiểm tra.',
    },
    {
      q: 'Lưu người dùng đang đăng nhập vào một biến toàn cục có vấn đề gì?',
      correct: 'Nhiều request chạy xen kẽ sẽ ghi đè lên nhau',
      wrong: ['Biến toàn cục không dùng được trong TypeScript', 'Hono xoá biến toàn cục sau mỗi request', 'Nó chỉ chậm hơn một chút'],
      explain: 'Server phục vụ nhiều request cùng lúc. Dùng <code>c.set</code> và <code>c.get</code> để dữ liệu gắn với đúng request.',
    },
    {
      q: 'Handler gặp lỗi nghiệp vụ. Cách làm được khuyên trong bài là gì?',
      correct: 'Handler chỉ <code>throw</code>, <code>app.onError</code> biến lỗi thành response',
      wrong: ['Mỗi handler tự bọc try/catch quanh toàn bộ thân hàm và trả 500', 'Gọi <code>process.exit(1)</code>', 'Trả 200 kèm thông báo lỗi'],
      explain: 'Một chỗ duy nhất quyết định lỗi nào thành mã nào và ghi log ra sao. Handler gọn và không ai quên xử lý.',
    },
    {
      q: '<code>c</code> trong <code>(c) =&gt; c.json(...)</code> là gì?',
      correct: 'Context: chứa request và các hàm tạo response',
      wrong: ['Kết nối tới database', 'Cấu hình của cả app', 'Biến đếm số request'],
      explain: '<code>c.req</code> đọc request, <code>c.json</code> và <code>c.text</code> tạo response, <code>c.set</code> và <code>c.get</code> giữ dữ liệu cho request này.',
    },
  ],
  'kiem-chung': [
    {
      q: 'Câu hỏi nào tốt nhất khi phỏng vấn giáo viên về vấn đề thu học phí?',
      correct: '"Tháng trước cô thu học phí thế nào, mất bao lâu?"',
      wrong: ['"Nếu em làm app thu học phí tự động thì cô có dùng không?"', '"Nếu có app này cô sẽ trả bao nhiêu?"', '"Cô thấy ý tưởng của em hay không?"'],
      explain: 'Hỏi về chuyện đã xảy ra trong cuộc sống của họ, không hỏi ý kiến về ý tưởng hay dự đoán tương lai. Đó là tinh thần của The Mom Test.',
    },
    {
      q: '200 người đăng ký danh sách chờ. Như vậy đã kiểm chứng xong chưa?',
      correct: 'Chưa: đăng ký không tốn gì, mới cho thấy tò mò',
      wrong: ['Rồi, 200 là con số đủ lớn', 'Rồi, nếu hơn một nửa số người đăng ký mở email xác nhận', 'Chưa, cần ít nhất 1.000 người'],
      explain: 'Tin cam kết hơn lời khen. Thời gian, uy tín, rồi tiền là các bậc cam kết mạnh dần.',
    },
    {
      q: 'Tín hiệu nào là cam kết mạnh nhất?',
      correct: 'Đặt cọc tiền',
      wrong: ['Khen ý tưởng hay', 'Bấm thích trang Facebook', 'Hứa sẽ dùng thử khi có'],
      explain: 'Tiền là thứ khó bỏ ra nhất, nên là bằng chứng rõ nhất rằng vấn đề có thật và đủ đau.',
    },
    {
      q: 'Vì sao phải viết luật quyết định trước khi thu dữ liệu?',
      correct: 'Để không tự diễn giải kết quả theo điều mình muốn tin',
      wrong: ['Để người được phỏng vấn biết mục tiêu', 'Vì luật pháp yêu cầu', 'Để thu được nhiều dữ liệu hơn'],
      explain: 'Viết trước "từ 5 người đặt cọc thì làm tiếp" chặn thiên kiến xác nhận: dữ liệu nào tới cũng không đổi được vạch đích.',
    },
    {
      q: 'Kiểm chứng xong, kết quả cho thấy giáo viên không thấy vấn đề đủ lớn. Nên hiểu thế nào?',
      correct: 'Đó là thông tin quý: biết sau 2 tuần thay vì sau vài tháng code',
      wrong: ['Đó là thất bại, nên giấu kết quả', 'Phỏng vấn đã sai, nên hỏi lại cho tới khi họ đồng ý', 'Nên làm sản phẩm luôn để họ thấy giá trị'],
      explain: 'Kết quả xấu sớm tiết kiệm được nhiều tháng. Mục tiêu của phỏng vấn là học, không phải thuyết phục.',
    },
  ],
};
