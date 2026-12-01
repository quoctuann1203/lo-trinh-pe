export type Day = 'Thứ Ba' | 'Thứ Năm' | 'Thứ Bảy' | 'Chủ nhật';

export type Video = {
  /** Mã video YouTube, 11 ký tự (phần sau v= trong URL). */
  id: string;
  title: string;
  source: string;
  why: string;
};

export type Topic = {
  /** Dùng làm URL: /tuan/1/<slug>. Nội dung chi tiết nằm ở src/content/week-N/<slug>.html */
  slug: string;
  title: string;
  navTitle: string;
  day: Day;
  /** Câu dẫn, cho phép HTML nội tuyến như <code>. */
  lead: string;
  videos: Video[];
  /** Ghi chú dưới video, cho phép HTML nội tuyến. */
  videoNote?: string | null;
};

/**
 * Một câu trắc nghiệm. Mọi chuỗi cho phép HTML nội tuyến như <code>.
 * Đáp án đúng viết riêng ở `correct`; lúc hiển thị, các lựa chọn được đảo thứ tự,
 * nên người viết không phải lo đáp án đúng luôn nằm ở vị trí A.
 */
export type QuizQuestion = {
  q: string;
  correct: string;
  /** 2–3 đáp án sai, mỗi cái là một hiểu nhầm có thật, không phải câu đùa. */
  wrong: string[];
  /** Vì sao đáp án đúng là đúng, và các đáp án sai sai ở đâu. Hiện sau khi chọn. */
  explain: string;
};

/** Trắc nghiệm của một tuần: slug chủ đề → các câu hỏi. Nằm ở src/content/week-N/quiz.ts */
export type WeekQuiz = Record<string, QuizQuestion[]>;

export type Block = { time: string; text: string };

export type Session = {
  day: Day;
  hours: number;
  focus: string;
  blocks: Block[];
  doneWhen: string;
  /** slug các chủ đề nên đọc trước buổi này */
  read: string[];
};

export type Week = {
  number: number;
  title: string;
  lead: string;
  goals: string[];
  sessions: Session[];
  topics: Topic[];
};
