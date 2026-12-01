import { readFileSync } from 'node:fs';
import path from 'node:path';
import { week1 } from '@/content/week-1';
import { week2 } from '@/content/week-2';
import { week3 } from '@/content/week-3';
import { week4 } from '@/content/week-4';
import { week5 } from '@/content/week-5';
import { week6 } from '@/content/week-6';
import { week7 } from '@/content/week-7';
import { quiz as quiz1 } from '@/content/week-1/quiz';
import { quiz as quiz2 } from '@/content/week-2/quiz';
import { quiz as quiz3 } from '@/content/week-3/quiz';
import { quiz as quiz4 } from '@/content/week-4/quiz';
import { quiz as quiz5 } from '@/content/week-5/quiz';
import { quiz as quiz6 } from '@/content/week-6/quiz';
import { quiz as quiz7 } from '@/content/week-7/quiz';
import type { QuizQuestion, Topic, Week, WeekQuiz } from '@/content/types';

/**
 * Các tuần đã soạn. Thêm tuần mới: tạo week-N.ts, thư mục week-N/ (bài HTML và quiz.ts),
 * rồi thêm vào `weeks` và `quizzes`.
 */
export const weeks: Week[] = [week1, week2, week3, week4, week5, week6, week7];

/** Trắc nghiệm theo số tuần. */
export const quizzes: Record<number, WeekQuiz> = { 1: quiz1, 2: quiz2, 3: quiz3, 4: quiz4, 5: quiz5, 6: quiz6, 7: quiz7 };

export function getQuiz(weekNumber: number, slug: string): QuizQuestion[] {
  return quizzes[weekNumber]?.[slug] ?? [];
}

export const TOTAL_WEEKS = 52;

export function getWeek(n: number): Week | undefined {
  return weeks.find((w) => w.number === n);
}

export function getTopic(week: Week, slug: string): Topic | undefined {
  return week.topics.find((t) => t.slug === slug);
}

/** Tô nghiêng phần comment `// ...` trong các khối code chưa được đánh dấu sẵn. */
export function markComments(html: string): string {
  return html.replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, (block, inner: string) => {
    if (inner.includes('class="c"')) return block;
    const marked = inner.replace(/(^|[^:'"])(\/\/[^\n<]*)/gm, '$1<span class="c">$2</span>');
    return `<pre><code>${marked}</code></pre>`;
  });
}

/** Đọc phần thân của một chủ đề lúc build. */
export function readTopicBody(weekNumber: number, slug: string): string {
  const file = path.join(process.cwd(), 'src', 'content', `week-${weekNumber}`, `${slug}.html`);
  return markComments(readFileSync(file, 'utf8'));
}
