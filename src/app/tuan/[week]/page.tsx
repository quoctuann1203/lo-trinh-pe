import type { Metadata } from 'next';
import { UnitOverview } from '@/components/UnitPages';
import { getUnit } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/tuan/[week]'>): Promise<Metadata> {
  const { week } = await params;
  return { title: `Tuần ${week}` };
}

export default async function WeekOverview({ params }: PageProps<'/tuan/[week]'>) {
  const { week } = await params;
  return <UnitOverview unit={getUnit('tuan', Number(week))} />;
}
