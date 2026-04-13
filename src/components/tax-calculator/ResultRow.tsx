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
        'flex items-center justify-between gap-4 py-2.5 border-b border-gray-100 last:border-0',
        highlight && 'py-3',
        muted && 'opacity-80'
      )}
    >
      <span
        className={cn(
          'text-sm text-gray-600',
          highlight && 'text-base font-semibold text-gray-800'
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'text-sm font-medium text-gray-900 tabular-nums text-right',
          highlight && 'text-lg font-bold text-amber-700'
        )}
      >
        {formatVnd(value)}
      </span>
    </div>
  );
}
