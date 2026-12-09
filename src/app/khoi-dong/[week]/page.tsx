import type { Metadata } from 'next';
import { UnitOverview } from '@/components/UnitPages';
import { getUnit } from '@/lib/content';

export async function generateMetadata({ params }: PageProps<'/khoi-dong/[week]'>): Promise<Metadata> {
  const { week } = await params;
  return { title: `Khởi động K${week}` };
}

export default async function WarmupOverview({ params }: PageProps<'/khoi-dong/[week]'>) {
  const { week } = await params;
  return <UnitOverview unit={getUnit('khoi-dong', Number(week))} />;
}
