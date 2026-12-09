import { UnitLayout } from '@/components/UnitPages';
import { getUnit, warmups } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
  return warmups.map((w) => ({ week: String(w.number) }));
}

export default async function WarmupLayout({ children, params }: LayoutProps<'/khoi-dong/[week]'>) {
  const { week } = await params;
  return <UnitLayout unit={getUnit('khoi-dong', Number(week))}>{children}</UnitLayout>;
}
