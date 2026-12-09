import { UnitLayout } from '@/components/UnitPages';
import { getUnit, weeks } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return weeks.map((w) => ({ week: String(w.number) }));
}

export default async function WeekLayout({ children, params }: LayoutProps<'/tuan/[week]'>) {
  const { week } = await params;
  return <UnitLayout unit={getUnit('tuan', Number(week))}>{children}</UnitLayout>;
}
