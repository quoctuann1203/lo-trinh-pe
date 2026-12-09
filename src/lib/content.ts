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
import { k1 } from '@/content/khoi-dong-1';
import { quiz as quizK1 } from '@/content/khoi-dong-1/quiz';
import { k2 } from '@/content/khoi-dong-2';
import { quiz as quizK2 } from '@/content/khoi-dong-2/quiz';
import { k3 } from '@/content/khoi-dong-3';
import { quiz as quizK3 } from '@/content/khoi-dong-3/quiz';
import type { QuizQuestion, Topic, Week, WeekQuiz } from '@/content/types';

/**
 * Các tuần đã soạn. Thêm tuần mới: tạo week-N.ts, thư mục week-N/ (bài HTML và quiz.ts),
 * rồi thêm vào `weeks` và `quizzes`.
 */
export const weeks: Week[] = [week1, week2, week3, week4, week5, week6, week7];

/** Trắc nghiệm theo số tuần. */
export const quizzes: Record<number, WeekQuiz> = { 1: quiz1, 2: quiz2, 3: quiz3, 4: quiz4, 5: quiz5, 6: quiz6, 7: quiz7 };

/** Giai đoạn 0 (Khởi động): các tuần K1–K3 đã soạn, đánh số 1, 2, 3, nằm ở /khoi-dong/N. */
export const warmups: Week[] = [k1, k2, k3];
export const warmupQuizzes: Record<number, WeekQuiz> = { 1: quizK1, 2: quizK2, 3: quizK3 };

export const TOTAL_WEEKS = 52;
export const TOTAL_WARMUPS = 3;

/**
 * Một đơn vị học: một tuần chính hoặc một tuần khởi động. Trang tổng quan, trang chủ đề,
 * mục lục, tiến độ và ôn tập đều làm việc với đơn vị, nên hai loại dùng chung một giao diện.
 */
export type Unit = {
  /** Khoá trong tiến độ đã lưu: "2" cho tuần 2, "k1" cho khởi động K1. */
  id: string;
  kind: 'tuan' | 'khoi-dong';
  week: Week;
  /** "Tuần 2", "Khởi động K1" */
  label: string;
  /** Chữ ngắn trên nút chọn tuần: "2", "K1" */
  short: string;
  href: string;
  /** Thư mục nội dung trong src/content */
  dir: string;
  quiz: WeekQuiz;
};

function toUnit(kind: Unit['kind'], week: Week): Unit {
  const n = week.number;
  return kind === 'tuan'
    ? { id: String(n), kind, week, label: `Tuần ${n}`, short: String(n), href: `/tuan/${n}`, dir: `week-${n}`, quiz: quizzes[n] ?? {} }
    : { id: `k${n}`, kind, week, label: `Khởi động K${n}`, short: `K${n}`, href: `/khoi-dong/${n}`, dir: `khoi-dong-${n}`, quiz: warmupQuizzes[n] ?? {} };
}

export const warmupUnits: Unit[] = warmups.map((w) => toUnit('khoi-dong', w));
export const weekUnits: Unit[] = weeks.map((w) => toUnit('tuan', w));
/** Mọi đơn vị đã soạn, theo thứ tự học: khởi động trước, rồi tới các tuần. */
export const units: Unit[] = [...warmupUnits, ...weekUnits];

export function getUnit(kind: Unit['kind'], n: number): Unit | undefined {
  return units.find((u) => u.kind === kind && u.week.number === n);
}

export function getQuiz(unit: Unit, slug: string): QuizQuestion[] {
  return unit.quiz[slug] ?? [];
}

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
export function readTopicBody(unit: Unit, slug: string): string {
  const file = path.join(process.cwd(), 'src', 'content', unit.dir, `${slug}.html`);
  return markComments(readFileSync(file, 'utf8'));
}
