import Link from 'next/link';
import { ContinueLink, OverallProgress, PhaseFold, WeekStatus } from '@/components/ProgressControls';
import { mapSections } from '@/content/fullstack-map';
import { phases, ROADMAP_URL, warmupPhase, type Phase } from '@/content/roadmap';
import { getUnit, TOTAL_WARMUPS, TOTAL_WEEKS, units, warmups, weeks, type Unit } from '@/lib/content';

export default function Roadmap() {
  const ready = units.map((u) => ({ id: u.id, label: u.label, href: u.href, slugs: u.week.topics.map((t) => t.slug) }));

  return (
    <main className="roadmap">
      <header className="rm-head">
        <p className="when">
          {TOTAL_WEEKS} tuần và {TOTAL_WARMUPS} tuần khởi động, khoảng 10 giờ mỗi tuần · đã soạn {weeks.length} tuần
          và {warmups.length} tuần khởi động
        </p>
        <h1>Lộ trình Full Stack Developer</h1>
        <p className="lead">
          Trở thành full-stack developer trong một năm, bám theo{' '}
          <a href={ROADMAP_URL} target="_blank" rel="noreferrer">
            roadmap Full Stack của roadmap.sh
          </a>
          : backend với Node.js và PostgreSQL, nền tảng web, React và Tailwind, rồi tự đưa ứng dụng lên AWS. Tuần có
          nhãn Checkpoint là tuần làm dự án để chốt kiến thức. Nền lập trình đã quên nhiều thì bắt đầu từ giai đoạn 0.
        </p>
        <div className="rm-links">
          <ContinueLink weeks={ready} />
          <Link className="btn ghost" href="/ban-do">
            Bản đồ Full Stack: đánh dấu từng chủ đề
          </Link>
          <Link className="btn ghost" href="/on-tap">
            Ôn tập trắc nghiệm
          </Link>
        </div>
        <OverallProgress weeks={ready} mapTotal={mapSections.reduce((n, s) => n + s.nodes.length, 0)} />
      </header>

      <ol className="phases">
        <PhaseItem
          phase={warmupPhase}
          n={0}
          kind="khoi-dong"
          range={`Giai đoạn 0 · khởi động K1–K${warmupPhase.weeks.length}`}
          ready={ready}
          note={
            <>
              Đã vững JavaScript, TypeScript và Git thì bỏ qua: làm trắc nghiệm của từng tuần khởi động (
              {warmups.map((w, i) => (
                <span key={w.number}>
                  {i > 0 && ', '}
                  <Link href={`/on-tap?tuan=k${w.number}`}>K{w.number}</Link>
                </span>
              ))}
              ), tuần nào đúng từ 80% trở lên thì bỏ qua tuần đó.
            </>
          }
        />
        {phases.map((phase, p) => (
          <PhaseItem
            key={phase.title}
            phase={phase}
            n={p + 1}
            kind="tuan"
            range={`Giai đoạn ${p + 1} · tuần ${phase.weeks[0].number}–${phase.weeks[phase.weeks.length - 1].number}`}
            ready={ready}
          />
        ))}
      </ol>
    </main>
  );
}

type Ready = { id: string; label: string; href: string; slugs: string[] }[];

function PhaseItem({
  phase,
  n,
  kind,
  range,
  ready,
  note,
}: {
  phase: Phase;
  n: number;
  kind: Unit['kind'];
  range: string;
  ready: Ready;
  note?: React.ReactNode;
}) {
  const label = (num: number) => (kind === 'tuan' ? `Tuần ${num}` : `K${num}`);
  return (
    <li className="phase">
      <div className="phase-head">
        <span className="phase-n" aria-hidden="true">
          {n}
        </span>
        <div>
          <p className="phase-range">{range}</p>
          <h2>{phase.title}</h2>
          <p className="phase-sum">{phase.summary}</p>
          {note && <p className="phase-sum">{note}</p>}
          {phase.roadmapTopics.length > 0 && (
            <ul className="rm-topics" aria-label="Chủ đề trên roadmap.sh">
              {phase.roadmapTopics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <PhaseFold
        weeks={phase.weeks.map((w) => (kind === 'tuan' ? String(w.number) : `k${w.number}`))}
        ready={ready}
      >
        <ol className="rm-weeks">
          {phase.weeks.map((w) => {
            const unit = getUnit(kind, w.number);
            const title = unit?.week.title ?? w.title;
            const checkpoint = w.checkpoint && <span className="rm-cp">Checkpoint</span>;
            const cpName = w.checkpoint && <span className="rm-meta">roadmap.sh: {w.checkpoint}</span>;
            return (
              <li key={w.number}>
                {unit ? (
                  <Link className="rm-week is-open" href={unit.href}>
                    <span className="rm-n">{label(w.number)}</span>
                    {checkpoint}
                    <span className="rm-title">{title}</span>
                    {cpName}
                    <WeekStatus unit={unit.id} slugs={unit.week.topics.map((t) => t.slug)} ready={ready} />
                  </Link>
                ) : (
                  <div className="rm-week" aria-label={`${label(w.number)}: ${title}, sắp có`}>
                    <span className="rm-n">{label(w.number)}</span>
                    {checkpoint}
                    <span className="rm-title">{title}</span>
                    {cpName}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </PhaseFold>
    </li>
  );
}
