import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface SectionCardProps {
  title?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

export default function SectionCard({
  title,
  icon,
  children,
  className,
  contentClassName,
}: SectionCardProps) {
  return (
    <Card className={cn('rounded-xl border-gray-200 dark:border-slate-800/60 shadow-sm dark:bg-slate-900/40', className)}>
      {(title || icon) && (
        <div className="px-6 pt-6 pb-0">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 flex items-center gap-2">
            {icon}
            {title}
          </h3>
        </div>
      )}
      <div className={cn('p-6', contentClassName)}>{children}</div>
    </Card>
  );
}
