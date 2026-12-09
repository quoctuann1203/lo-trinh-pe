'use client';

import Link from 'next/link';
import { useState } from 'react';
import { currentUnit, topicKey, useProgress, type UnitSlugs } from '@/lib/progress';

/** Số chủ đề đã hiểu của một đơn vị, hiện trên thẻ tuần ở trang lộ trình. */
export function WeekStatus({ unit, slugs, ready }: { unit: string; slugs: string[]; ready: UnitSlugs[] }) {
  const { progress } = useProgress();
  const done = slugs.filter((s) => progress.done[topicKey(unit, s)]).length;
  if (done === slugs.length) return <span className="rm-status is-done">Đã xong ✓</span>;
  if (currentUnit(ready, progress.done)?.id === unit) {
    return <span className="rm-status is-current">Đang học{done > 0 ? ` · ${done}/${slugs.length}` : ''}</span>;
  }
  if (done === 0) return <span className="rm-status">{slugs.length} chủ đề</span>;
  return (
    <span className="rm-status is-going">
      {done}/{slugs.length} chủ đề đã hiểu
    </span>
  );
}

/** Tiến độ chung ở đầu trang chủ. */
export function OverallProgress({ weeks, mapTotal }: { weeks: UnitSlugs[]; mapTotal: number }) {
  const { progress } = useProgress();
  const total = weeks.reduce((n, w) => n + w.slugs.length, 0);
  const done = weeks.reduce((n, w) => n + w.slugs.filter((s) => progress.done[topicKey(w.id, s)]).length, 0);
  const mapDone = Object.values(progress.map).filter(Boolean).length;
  return (
    <div className="rm-overall" aria-live="polite">
      Đã hiểu{' '}
      <strong>
        {done}/{total}
      </strong>{' '}
      chủ đề đã soạn · bản đồ Full Stack{' '}
      <strong>
        {mapDone}/{mapTotal}
      </strong>{' '}
      mục
      <div className="progress-bar">
        <i style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
      </div>
    </div>
  );
}

/** Trên điện thoại, giai đoạn không chứa tuần đang học được thu gọn. `weeks` là id các đơn vị. */
export function PhaseFold({
  weeks,
  ready,
  children,
}: {
  weeks: string[];
  ready: UnitSlugs[];
  children: React.ReactNode;
}) {
  const { progress } = useProgress();
  const [toggled, setToggled] = useState<boolean | null>(null);
  const current = currentUnit(ready, progress.done);
  const open = toggled ?? (current !== undefined && weeks.includes(current.id));
  return (
    <div className={`fold${open ? '' : ' is-folded'}`}>
      {children}
      <button type="button" className="fold-btn" aria-expanded={open} onClick={() => setToggled(!open)}>
        {open ? 'Thu gọn' : `Xem ${weeks.length} tuần`}
      </button>
    </div>
  );
}

/** Nút đưa người học tới đơn vị đang học. */
export function ContinueLink({ weeks }: { weeks: UnitSlugs[] }) {
  const { progress } = useProgress();
  const started = weeks.some((w) => w.slugs.some((s) => progress.done[topicKey(w.id, s)]));
  const next = currentUnit(weeks, progress.done);
  const name = next.label.charAt(0).toLowerCase() + next.label.slice(1);
  return (
    <Link className="btn" href={next.href}>
      {started ? `Học tiếp ${name}` : `Bắt đầu từ ${name}`}
    </Link>
  );
}

export function DoneButton({ week, slug }: { week: string; slug: string }) {
  const { progress, toggleDone } = useProgress();
  const done = !!progress.done[topicKey(week, slug)];
  return (
    <button type="button" className="btn" aria-pressed={done} onClick={() => toggleDone(topicKey(week, slug))}>
      {done ? 'Đã hiểu ✓' : 'Tôi đã hiểu chủ đề này'}
    </button>
  );
}

export function GoalsChecklist({ week, goals }: { week: string; goals: string[] }) {
  const { progress, toggleGoal } = useProgress();
  return (
    <ul className="checklist">
      {goals.map((g, i) => {
        const key = `${week}/${i}`;
        const id = `goal-${week}-${i}`;
        return (
          <li key={key}>
            <label htmlFor={id}>
              <input id={id} type="checkbox" checked={!!progress.goals[key]} onChange={() => toggleGoal(key)} />
              <span>{g}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

/** Điểm trắc nghiệm từng chủ đề của một đơn vị, ở trang tổng quan. */
export function QuizScores({
  week,
  href,
  topics,
}: {
  week: string;
  href: string;
  topics: { slug: string; navTitle: string; count: number }[];
}) {
  const { progress } = useProgress();
  return (
    <ol className="quiz-scores">
      {topics.map((t, i) => {
        const s = progress.quiz[topicKey(week, t.slug)];
        const full = s && s.best === s.total;
        return (
          <li key={t.slug}>
            <Link href={`${href}/${t.slug}#trac-nghiem`}>
              {i + 1}. {t.navTitle}
            </Link>
            <span className={`quiz-score${full ? ' is-full' : s ? ' is-some' : ''}`}>
              {s ? `cao nhất ${s.best}/${s.total}` : `${t.count} câu, chưa làm`}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
