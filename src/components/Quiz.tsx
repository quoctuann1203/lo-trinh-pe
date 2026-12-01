'use client';

import { useState } from 'react';
import type { QuizQuestion } from '@/content/types';
import { useProgress } from '@/lib/progress';
import { choicesFor } from '@/lib/quiz';

const LETTERS = 'ABCD';

export type QuizItem = QuizQuestion & {
  /** Nguồn của câu hỏi, hiện ở trang ôn tập tổng hợp, ví dụ "Tuần 5 · Transaction". */
  from?: { label: string; href: string };
};

/**
 * Trắc nghiệm ôn tập. Chọn một đáp án là khoá câu đó và hiện giải thích ngay,
 * để người học biết sai ở đâu khi còn nhớ mình đã nghĩ gì. Làm hết thì hiện điểm
 * và lưu vào tiến độ nếu có `saveKey`. "Làm lại" đảo thứ tự các lựa chọn.
 */
export function Quiz({ questions, saveKey }: { questions: QuizItem[]; saveKey?: string }) {
  const { progress, saveQuiz } = useProgress();
  const [attempt, setAttempt] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(() => questions.map(() => null));

  const total = questions.length;
  const choices = questions.map((q) => choicesFor(q, attempt));
  const answered = picks.filter((p) => p !== null).length;
  const score = picks.filter((p, i) => p !== null && choices[i][p].correct).length;
  const finished = answered === total;
  const saved = saveKey ? progress.quiz[saveKey] : undefined;

  function pick(qi: number, ci: number) {
    if (picks[qi] !== null) return;
    const next = picks.map((p, i) => (i === qi ? ci : p));
    setPicks(next);
    if (saveKey && next.every((p) => p !== null)) {
      const s = next.filter((p, i) => choices[i][p as number].correct).length;
      saveQuiz(saveKey, s, total);
    }
  }

  function retry() {
    setAttempt((a) => a + 1);
    setPicks(questions.map(() => null));
  }

  return (
    <div className="quiz">
      <p className="quiz-meta" aria-live="polite">
        {finished
          ? `Xong: đúng ${score}/${total} câu.`
          : `Đã làm ${answered}/${total} câu${answered ? `, đúng ${score}` : ''}.`}
        {saved && !finished && ` Lần trước: ${saved.last}/${saved.total}, cao nhất ${saved.best}/${saved.total}.`}
      </p>
      <ol className="quiz-list">
        {questions.map((q, qi) => {
          const chosen = picks[qi];
          const done = chosen !== null;
          const right = done && choices[qi][chosen].correct;
          const name = `q-${saveKey ?? 'mix'}-${qi}`;
          return (
            <li key={`${attempt}-${qi}`} className={`quiz-q${done ? (right ? ' is-right' : ' is-wrong') : ''}`}>
              <fieldset>
                <legend>
                  <span className="quiz-n">Câu {qi + 1}.</span> <span dangerouslySetInnerHTML={{ __html: q.q }} />
                </legend>
                {q.from && (
                  <p className="quiz-from">
                    <a href={q.from.href}>{q.from.label}</a>
                  </p>
                )}
                <div className="quiz-choices">
                  {choices[qi].map((c, ci) => {
                    const state = !done ? '' : c.correct ? ' is-answer' : ci === chosen ? ' is-picked' : ' is-dim';
                    return (
                      <label key={ci} className={`quiz-choice${state}`}>
                        <input
                          type="radio"
                          name={name}
                          checked={chosen === ci}
                          disabled={done}
                          onChange={() => pick(qi, ci)}
                        />
                        <span className="quiz-letter" aria-hidden="true">
                          {LETTERS[ci]}
                        </span>
                        <span className="quiz-text" dangerouslySetInnerHTML={{ __html: c.html }} />
                        {done && c.correct && <span className="quiz-mark">Đáp án đúng</span>}
                        {done && !c.correct && ci === chosen && <span className="quiz-mark">Bạn chọn</span>}
                      </label>
                    );
                  })}
                </div>
                {done && (
                  <div className="quiz-explain" role="status">
                    <p className="quiz-verdict">{right ? 'Đúng rồi.' : 'Chưa đúng.'}</p>
                    <p dangerouslySetInnerHTML={{ __html: q.explain }} />
                  </div>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
      {finished && (
        <div className="quiz-result">
          <p>
            <strong>
              Đúng {score}/{total} câu.
            </strong>{' '}
            {score === total
              ? 'Bạn nắm chắc chủ đề này.'
              : score >= Math.ceil(total * 0.6)
                ? 'Đọc lại phần giải thích của các câu sai, rồi làm lại.'
                : 'Nên đọc lại bài, nhất là phần Từ khoá và Bút đỏ, rồi làm lại.'}
          </p>
          <button type="button" className="btn ghost" onClick={retry}>
            Làm lại (đảo thứ tự đáp án)
          </button>
        </div>
      )}
    </div>
  );
}
