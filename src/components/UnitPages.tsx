import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DoneButton, GoalsChecklist, QuizScores } from '@/components/ProgressControls';
import { Quiz } from '@/components/Quiz';
import { Sidebar, type NavChip } from '@/components/Sidebar';
import { VideoPlayer } from '@/components/VideoPlayer';
import {
  getQuiz,
  getTopic,
  readTopicBody,
  TOTAL_WARMUPS,
  TOTAL_WEEKS,
  warmupUnits,
  weekUnits,
  type Unit,
} from '@/lib/content';

/**
 * Giao diện dùng chung cho tuần chính (/tuan/N) và tuần khởi động (/khoi-dong/N):
 * khung có mục lục, trang tổng quan và trang một chủ đề.
 */

function chipsFor(unit: Unit): NavChip[] {
  const ready = unit.kind === 'tuan' ? weekUnits : warmupUnits;
  const total = unit.kind === 'tuan' ? TOTAL_WEEKS : TOTAL_WARMUPS;
  const chips: NavChip[] = ready.map((u) => ({ short: u.short, label: u.label, href: u.href }));
  const next = ready.length + 1;
  const prefix = unit.kind === 'tuan' ? '' : 'K';
  if (next <= total) chips.push({ short: `${prefix}${next}`, label: '' });
  if (next + 1 < total) chips.push({ short: '…', label: '' });
  if (next < total) chips.push({ short: `${prefix}${total}`, label: '' });
  return chips;
}

export function UnitLayout({ unit, children }: { unit: Unit | undefined; children: React.ReactNode }) {
  if (!unit) notFound();
  const nav = {
    id: unit.id,
    label: unit.label,
    href: unit.href,
    topics: unit.week.topics.map((t) => ({ slug: t.slug, navTitle: t.navTitle, day: t.day })),
  };
  const subtitle =
    unit.kind === 'tuan' ? `${TOTAL_WEEKS} tuần, khoảng 10 giờ mỗi tuần` : `Giai đoạn 0 · ${TOTAL_WARMUPS} tuần khởi động`;

  return (
    <div className="app">
      <Sidebar unit={nav} chips={chipsFor(unit)} subtitle={subtitle} />
      <main>
        <div className="page">{children}</div>
      </main>
    </div>
  );
}

export function UnitOverview({ unit }: { unit: Unit | undefined }) {
  if (!unit) notFound();
  const { week } = unit;
  const index = new Map(week.topics.map((t, i) => [t.slug, i + 1]));
  const where =
    unit.kind === 'tuan'
      ? `Tuần ${week.number} trên ${TOTAL_WEEKS}`
      : `Giai đoạn 0 · khởi động K${week.number} trên ${TOTAL_WARMUPS}, trước tuần 1`;

  return (
    <article className="view">
      <p className="when">{where}</p>
      <h1>{week.title}</h1>
      <p className="lead">{week.lead}</p>

      <h2>Mục tiêu cuối tuần</h2>
      <GoalsChecklist week={unit.id} goals={week.goals} />

      <h2>Bốn buổi trong tuần</h2>
      <div className="sessions">
        {week.sessions.map((s) => (
          <section key={s.day} className="session">
            <header>
              <h3>{s.day}</h3>
              <span className="hours">{s.hours} giờ</span>
            </header>
            <p className="focus">{s.focus}</p>
            <ol className="blocks">
              {s.blocks.map((b) => (
                <li key={b.time}>
                  <span className="time">{b.time}</span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ol>
            <p className="done-when">
              <strong>Xong khi:</strong> {s.doneWhen}
            </p>
            {s.read.length > 0 && (
              <p className="read">
                Đọc trước:{' '}
                {s.read.map((slug, i) => {
                  const t = week.topics.find((x) => x.slug === slug);
                  return (
                    <span key={slug}>
                      {i > 0 && ', '}
                      <Link href={`${unit.href}/${slug}`}>
                        {index.get(slug)}. {t?.navTitle}
                      </Link>
                    </span>
                  );
                })}
              </p>
            )}
          </section>
        ))}
      </div>

      <h2>Cách học mỗi chủ đề</h2>
      <ol className="list">
        <li>Xem video trước. Video phát ngay trong trang, phụ đề tiếng Anh được bật sẵn nếu video có.</li>
        <li>Đọc phần giải thích, gõ lại code ví dụ và chạy thử. Đừng chỉ đọc.</li>
        <li>Đọc phần bút đỏ: những câu nghe có vẻ đúng nhưng sai, và người phỏng vấn hay gài.</li>
        <li>Với mỗi câu hỏi phỏng vấn, tự trả lời thành tiếng trong 60 giây rồi mới mở cách trả lời.</li>
        <li>Làm phần trắc nghiệm cuối bài. Câu nào sai thì đọc giải thích, rồi tìm lại đoạn đó trong bài.</li>
      </ol>

      <h2>Trắc nghiệm ôn tập</h2>
      <p>
        Mỗi chủ đề có một bộ trắc nghiệm ở cuối bài. Điểm cao nhất được lưu trong trình duyệt này. Muốn ôn cả tuần một
        lượt, dùng <Link href={`/on-tap?tuan=${unit.id}`}>trang ôn tập</Link> để trộn câu hỏi của{' '}
        {week.topics.length} chủ đề.
      </p>
      <QuizScores
        week={unit.id}
        href={unit.href}
        topics={week.topics.map((t) => ({ slug: t.slug, navTitle: t.navTitle, count: getQuiz(unit, t.slug).length }))}
      />
      <div className="finish">
        <span />
        <Link className="btn" href={`${unit.href}/${week.topics[0].slug}`}>
          Bắt đầu chủ đề 1
        </Link>
      </div>
    </article>
  );
}

export function TopicView({ unit, slug }: { unit: Unit | undefined; slug: string }) {
  const topic = unit && getTopic(unit.week, slug);
  if (!unit || !topic) notFound();
  const { week } = unit;
  const i = week.topics.indexOf(topic);
  const next = week.topics[i + 1];
  const body = readTopicBody(unit, topic.slug);
  const quiz = getQuiz(unit, topic.slug);
  const name = unit.label.charAt(0).toLowerCase() + unit.label.slice(1);

  return (
    <article className="view">
      <p className="when">
        Chủ đề {i + 1} trên {week.topics.length}, đọc trước buổi {topic.day}
      </p>
      <h1>{topic.title}</h1>
      <p className="lead" dangerouslySetInnerHTML={{ __html: topic.lead }} />
      <VideoPlayer videos={topic.videos} note={topic.videoNote} />
      <div className="body" dangerouslySetInnerHTML={{ __html: body }} />
      {quiz.length > 0 && (
        <section className="quiz-wrap" aria-labelledby="trac-nghiem">
          <h2 id="trac-nghiem">Trắc nghiệm ôn tập</h2>
          <p>
            {quiz.length} câu, mỗi câu một đáp án đúng. Chọn xong là thấy giải thích ngay. Làm lại sau vài ngày để
            xem mình còn nhớ không.
          </p>
          <Quiz questions={quiz} saveKey={`${unit.id}/${topic.slug}`} />
        </section>
      )}
      <div className="finish">
        <DoneButton week={unit.id} slug={topic.slug} />
        {next ? (
          <Link className="btn ghost" href={`${unit.href}/${next.slug}`}>
            Chủ đề tiếp: {next.navTitle}
          </Link>
        ) : (
          <Link className="btn ghost" href={unit.href}>
            Về tổng quan {name}
          </Link>
        )}
      </div>
    </article>
  );
}
