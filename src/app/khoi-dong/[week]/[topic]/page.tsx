import type { Metadata } from 'next';
import { TopicView } from '@/components/UnitPages';
import { getTopic, getUnit, warmupUnits } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return warmupUnits.flatMap((u) => u.week.topics.map((t) => ({ week: String(u.week.number), topic: t.slug })));
}

export async function generateMetadata({ params }: PageProps<'/khoi-dong/[week]/[topic]'>): Promise<Metadata> {
  const { week, topic: slug } = await params;
  const unit = getUnit('khoi-dong', Number(week));
  const topic = unit && getTopic(unit.week, slug);
  return { title: topic ? `Khởi động K${week}: ${topic.navTitle}` : 'Không tìm thấy' };
}

export default async function WarmupTopicPage({ params }: PageProps<'/khoi-dong/[week]/[topic]'>) {
  const { week, topic } = await params;
  return <TopicView unit={getUnit('khoi-dong', Number(week))} slug={topic} />;
}
