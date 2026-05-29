import { cn } from '@/lib/utils';
import { formatVnd } from '@/lib/tax-calculator/format';

interface ResultRowProps {
  label: string;
  value: number;
  highlight?: boolean;
  muted?: boolean;
}

export default function ResultRow({
  label,
  value,
  highlight = false,
  muted = false,
}: ResultRowProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 py-2.5 border-b border-slate-150 dark:border-slate-800/80 last:border-0',
        highlight && 'py-3',
        muted && 'opacity-80'
      )}
    >
      <span
        className={cn(
          'text-sm text-slate-600 dark:text-slate-400 font-medium',
          highlight && 'text-base font-bold text-slate-850 dark:text-slate-100'
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'text-sm font-semibold text-slate-900 dark:text-slate-200 tabular-nums text-right',
          highlight && 'text-lg font-extrabold text-amber-700 dark:text-amber-400'
        )}
      >
        {formatVnd(value)}
      </span>
    </div>
  );
}
