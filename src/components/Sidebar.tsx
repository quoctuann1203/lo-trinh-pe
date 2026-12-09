'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { topicKey, useProgress } from '@/lib/progress';

export type NavTopic = { slug: string; navTitle: string; day: string };
/** Đơn vị đang mở: một tuần, hoặc một tuần khởi động. */
export type NavUnit = { id: string; label: string; href: string; topics: NavTopic[] };
/** Một nút trên hàng chọn tuần. Không có `href` là tuần chưa soạn. */
export type NavChip = { short: string; label: string; href?: string };

export function Sidebar({ unit, chips, subtitle }: { unit: NavUnit; chips: NavChip[]; subtitle: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { progress } = useProgress();
  const base = unit.href;
  const name = unit.label.charAt(0).toLowerCase() + unit.label.slice(1);
  const doneCount = unit.topics.filter((t) => progress.done[topicKey(unit.id, t.slug)]).length;
  const items = [{ href: base, label: `Tổng quan ${name}`, n: '', day: '' }].concat(
    unit.topics.map((t, i) => ({ href: `${base}/${t.slug}`, label: t.navTitle, n: String(i + 1), day: t.day })),
  );

  return (
    <>
      <div className="mobile-nav">
        <label htmlFor="m-select">Đang học</label>
        <select id="m-select" value={pathname} onChange={(e) => router.push(e.target.value)}>
          <option value="/">Về lộ trình 52 tuần</option>
          <option value={`/on-tap?tuan=${unit.id}`}>Ôn tập trắc nghiệm {name}</option>
          {chips.map((c) =>
            c.href ? (
              <option key={`c${c.href}`} value={c.href} hidden={c.href === base}>
                Chuyển sang {c.label.charAt(0).toLowerCase() + c.label.slice(1)}
              </option>
            ) : null,
          )}
          {items.map((it) => (
            <option key={it.href} value={it.href}>
              {it.n ? `${it.n}. ` : ''}
              {it.label}
            </option>
          ))}
        </select>
      </div>

      <nav className="toc" aria-label={`Mục lục ${name}`}>
        <p className="brand">
          <Link href="/">Lộ trình Full Stack Developer</Link>
          <small>{subtitle}</small>
        </p>
        <div className="weeks" role="group" aria-label="Chọn tuần">
          {chips.map((c, i) =>
            c.href ? (
              <Link key={c.href} href={c.href} aria-current={c.href === base ? 'true' : undefined} title={c.label}>
                {c.short}
              </Link>
            ) : (
              <span key={`s${i}`} title="Chưa soạn">
                {c.short}
              </span>
            ),
          )}
        </div>
        <div className="progress">
          {doneCount}/{unit.topics.length} chủ đề {name} đã hiểu
          <div className="progress-bar">
            <i style={{ width: `${(doneCount / unit.topics.length) * 100}%` }} />
          </div>
        </div>
        <ol>
          {items.map((it, i) => {
            const slug = i === 0 ? '' : unit.topics[i - 1].slug;
            const score = slug ? progress.quiz[topicKey(unit.id, slug)] : undefined;
            const done = slug && progress.done[topicKey(unit.id, slug)];
            return (
              <li key={it.href}>
                <Link
                  href={it.href}
                  aria-current={pathname === it.href ? 'page' : undefined}
                  className={done ? 'is-done' : undefined}
                >
                  <span className="n">{it.n}</span>
                  <span>
                    {it.label}
                    {it.day && (
                      <span className="day">
                        Đọc trước {it.day}
                        {score && (
                          <>
                            {' · '}trắc nghiệm {score.best}/{score.total}
                          </>
                        )}
                      </span>
                    )}
                  </span>
                  <span className="tick" aria-hidden="true">
                    ✓
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
        <Link className="toc-review" href={`/on-tap?tuan=${unit.id}`}>
          Ôn tập trắc nghiệm {name}
        </Link>
      </nav>
    </>
  );
}
