import type { Metadata } from 'next';
import { TopicView } from '@/components/UnitPages';
import { getTopic, getUnit, weekUnits } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return weekUnits.flatMap((u) => u.week.topics.map((t) => ({ week: String(u.week.number), topic: t.slug })));
}

export async function generateMetadata({ params }: PageProps<'/tuan/[week]/[topic]'>): Promise<Metadata> {
  const { week, topic: slug } = await params;
  const unit = getUnit('tuan', Number(week));
  const topic = unit && getTopic(unit.week, slug);
  return { title: topic ? `Tuần ${week}: ${topic.navTitle}` : 'Không tìm thấy' };
}

export default async function TopicPage({ params }: PageProps<'/tuan/[week]/[topic]'>) {
  const { week, topic } = await params;
  return <TopicView unit={getUnit('tuan', Number(week))} slug={topic} />;
}
