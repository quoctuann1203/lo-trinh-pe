'use client';

import { useSyncExternalStore } from 'react';

/** Tiến độ học lưu trong localStorage của trình duyệt này. */
/** `map` là các mục đã xong trên bản đồ Full Stack (/ban-do), theo id của mục. */
/** `quiz` là điểm trắc nghiệm theo chủ đề (`tuần/slug`): lần gần nhất và cao nhất. */
export type QuizScore = { last: number; best: number; total: number };
type Progress = {
  done: Record<string, boolean>;
  goals: Record<string, boolean>;
  map: Record<string, boolean>;
  quiz: Record<string, QuizScore>;
};

const KEY = 'pe-roadmap-progress-v1';
const EMPTY: Progress = { done: {}, goals: {}, map: {}, quiz: {} };
const listeners = new Set<() => void>();
let cache: Progress | null = null;

function read(): Progress {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Trình duyệt chặn lưu trữ: tiến độ chỉ giữ trong phiên này.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    progress,
    toggleDone(key: string) {
      const p = read();
      write({ ...p, done: { ...p.done, [key]: !p.done[key] } });
    },
    toggleGoal(key: string) {
      const p = read();
      write({ ...p, goals: { ...p.goals, [key]: !p.goals[key] } });
    },
    toggleMap(id: string) {
      const p = read();
      write({ ...p, map: { ...p.map, [id]: !p.map[id] } });
    },
    saveQuiz(key: string, score: number, total: number) {
      const p = read();
      const prev = p.quiz[key];
      const best = prev && prev.total === total ? Math.max(prev.best, score) : score;
      write({ ...p, quiz: { ...p.quiz, [key]: { last: score, best, total } } });
    },
  };
}

/** Khoá tiến độ của một chủ đề: `<id đơn vị>/<slug>`, ví dụ `2/vitest` hay `k1/closure`. */
export const topicKey = (unitId: string, slug: string) => `${unitId}/${slug}`;

/** Một đơn vị đã soạn (tuần hoặc khởi động) và slug các chủ đề của nó, theo thứ tự học. */
export type UnitSlugs = { id: string; label: string; href: string; slugs: string[] };

/**
 * Đơn vị đang học. Bắt đầu từ đơn vị xa nhất đã có chủ đề đánh dấu hiểu, lấy đơn vị đầu tiên từ đó
 * còn chủ đề chưa hiểu. Người đã học tuần 2 mà bỏ qua phần khởi động sẽ không bị kéo về K1.
 * Chưa học gì thì là đơn vị đầu tiên; xong hết thì là đơn vị cuối.
 */
export function currentUnit(units: UnitSlugs[], done: Record<string, boolean>): UnitSlugs {
  const hasDone = (u: UnitSlugs) => u.slugs.some((s) => done[topicKey(u.id, s)]);
  let from = 0;
  units.forEach((u, i) => {
    if (hasDone(u)) from = i;
  });
  const next = units.slice(from).find((u) => u.slugs.some((s) => !done[topicKey(u.id, s)]));
  return next ?? units[units.length - 1];
}
