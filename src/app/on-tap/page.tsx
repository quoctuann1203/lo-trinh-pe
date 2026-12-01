import Link from 'next/link';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { QuizReview, type ReviewWeek } from '@/components/QuizReview';
import { getQuiz, weeks } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Ôn tập trắc nghiệm',
  description: 'Trộn câu trắc nghiệm của nhiều chủ đề để ôn lại kiến thức các tuần đã học.',
};

export default function ReviewPage() {
  const data: ReviewWeek[] = weeks.map((w) => ({
    number: w.number,
    title: w.title,
    topics: w.topics.map((t) => {
      const href = `/tuan/${w.number}/${t.slug}`;
      const label = `Tuần ${w.number} · ${t.navTitle}`;
      return {
        key: `${w.number}/${t.slug}`,
        label,
        href,
        questions: getQuiz(w.number, t.slug).map((q) => ({ ...q, from: { label, href } })),
      };
    }),
  }));
  const total = data.reduce((n, w) => n + w.topics.reduce((m, t) => m + t.questions.length, 0), 0);

  return (
    <main className="roadmap">
      <header className="rm-head">
        <p className="when">
          <Link href="/">← Lộ trình 52 tuần</Link>
        </p>
        <h1>Ôn tập trắc nghiệm</h1>
        <p className="lead">
          {total} câu hỏi từ mọi chủ đề đã soạn. Chọn tuần, chọn số câu, rồi làm một bộ trộn ngẫu nhiên. Mỗi câu có
          giải thích, và dưới câu hỏi có link về bài gốc nếu bạn cần đọc lại.
        </p>
        <p>
          Nhớ lâu nhất là khi tự nhớ lại sau vài ngày, không phải khi đọc lại ngay. Nên ôn tuần trước vào đầu buổi Thứ
          Ba, mỗi lần 10 câu.
        </p>
      </header>
      <div className="view">
        <Suspense fallback={<p className="quiz-meta">Đang tải câu hỏi…</p>}>
          <QuizReview weeks={data} />
        </Suspense>
      </div>
    </main>
  );
}
