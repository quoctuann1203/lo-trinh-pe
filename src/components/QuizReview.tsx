'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Quiz, type QuizItem } from '@/components/Quiz';
import { useProgress } from '@/lib/progress';

export type ReviewTopic = { key: string; label: string; href: string; questions: QuizItem[] };
/** Một đơn vị để chọn ôn: `id` là "2" cho tuần 2, "k1" cho khởi động K1, cũng là giá trị của ?tuan= trên URL. */
export type ReviewWeek = { id: string; label: string; title: string; topics: ReviewTopic[] };

const SIZES = [10, 20, 30];

/** Lấy ngẫu nhiên `n` phần tử, không trùng. */
function sample<T>(items: T[], n: number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

/**
 * Ôn tập trộn nhiều chủ đề: chọn tuần, chọn số câu, rồi làm một bộ câu hỏi ngẫu nhiên.
 * Tuỳ chọn "ưu tiên chủ đề yếu" lấy câu từ các chủ đề chưa làm hoặc điểm cao nhất còn thấp trước.
 */
export function QuizReview({ weeks }: { weeks: ReviewWeek[] }) {
  const params = useSearchParams();
  const { progress } = useProgress();
  const [selected, setSelected] = useState<string[]>(() => {
    const want = params.get('tuan');
    return weeks.some((w) => w.id === want) ? [want!] : weeks.map((w) => w.id);
  });
  const [size, setSize] = useState(10);
  const [weakFirst, setWeakFirst] = useState(false);
  const [round, setRound] = useState<{ id: number; questions: QuizItem[] } | null>(null);

  const pool = weeks.filter((w) => selected.includes(w.id)).flatMap((w) => w.topics);
  const available = pool.reduce((n, t) => n + t.questions.length, 0);

  function toggle(id: string) {
    // Giữ thứ tự học: khởi động trước, rồi các tuần.
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : weeks.map((w) => w.id).filter((x) => x === id || s.includes(x))));
  }

  /** Tỉ lệ đúng cao nhất của chủ đề; chưa làm thì coi như 0. */
  function strength(t: ReviewTopic) {
    const s = progress.quiz[t.key];
    return s ? s.best / s.total : 0;
  }

  function start() {
    let picked: QuizItem[];
    if (weakFirst) {
      // Xếp chủ đề yếu lên đầu, rồi lấy lần lượt mỗi chủ đề một câu cho tới khi đủ.
      const topics = sample(pool, pool.length)
        .sort((a, b) => strength(a) - strength(b))
        .map((t) => sample(t.questions, t.questions.length));
      picked = [];
      for (let i = 0; picked.length < size && topics.some((q) => q.length > i); i++) {
        for (const qs of topics) if (qs[i] && picked.length < size) picked.push(qs[i]);
      }
      picked = sample(picked, picked.length);
    } else {
      picked = sample(
        pool.flatMap((t) => t.questions),
        size,
      );
    }
    setRound({ id: Date.now(), questions: picked });
  }

  const weak = weeks
    .flatMap((w) => w.topics)
    .filter((t) => progress.quiz[t.key] && strength(t) < 0.8)
    .sort((a, b) => strength(a) - strength(b))
    .slice(0, 6);

  return (
    <div className="review">
      <fieldset className="review-pick">
        <legend>Ôn những tuần nào</legend>
        <div className="review-weeks">
          {weeks.map((w) => (
            <label key={w.id} className="review-chip">
              <input type="checkbox" checked={selected.includes(w.id)} onChange={() => toggle(w.id)} />
              <span>
                {w.label}
                <small>{w.title}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="review-pick">
        <legend>Bao nhiêu câu</legend>
        <div className="review-sizes">
          {SIZES.map((n) => (
            <label key={n} className="review-chip is-small">
              <input type="radio" name="size" checked={size === n} onChange={() => setSize(n)} />
              <span>{n} câu</span>
            </label>
          ))}
        </div>
        <label className="review-weak">
          <input type="checkbox" checked={weakFirst} onChange={() => setWeakFirst(!weakFirst)} />
          <span>Ưu tiên chủ đề chưa làm hoặc điểm còn thấp</span>
        </label>
      </fieldset>

      <p className="review-go">
        <button type="button" className="btn" onClick={start} disabled={available === 0}>
          {round ? 'Tạo bộ câu hỏi mới' : 'Bắt đầu ôn'}
        </button>
        <span className="quiz-meta">
          {available === 0 ? 'Chọn ít nhất một tuần.' : `Có ${available} câu trong các tuần đã chọn.`}
        </span>
      </p>

      {weak.length > 0 && !round && (
        <div className="review-weakest">
          <h2>Chủ đề nên ôn lại</h2>
          <ul>
            {weak.map((t) => {
              const s = progress.quiz[t.key];
              return (
                <li key={t.key}>
                  <Link href={`${t.href}#trac-nghiem`}>{t.label}</Link>{' '}
                  <span className="quiz-meta">
                    cao nhất {s.best}/{s.total}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {round && <Quiz key={round.id} questions={round.questions} />}
    </div>
  );
}
