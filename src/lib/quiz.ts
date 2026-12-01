import type { QuizQuestion } from '@/content/types';

/** Băm chuỗi thành số 32 bit (FNV-1a). Server và trình duyệt cho cùng kết quả. */
export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Bộ sinh số giả ngẫu nhiên có hạt giống (mulberry32), để đảo thứ tự giống nhau ở server và client. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  const next = rng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export type Choice = { html: string; correct: boolean };

/** Các lựa chọn của một câu, đảo theo nội dung câu hỏi và lượt làm. Lượt 0 luôn ra cùng một thứ tự. */
export function choicesFor(question: QuizQuestion, attempt: number): Choice[] {
  const all = [{ html: question.correct, correct: true }, ...question.wrong.map((html) => ({ html, correct: false }))];
  return shuffle(all, hash(`${question.q}#${attempt}`));
}
