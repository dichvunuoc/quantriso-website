'use client';

import { Label } from '@/components/ui/label';

interface DependentsInputProps {
  id: string;
  value: number;
  onChange: (value: number) => void;
}

export default function DependentsInput({
  id,
  value,
  onChange,
}: DependentsInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-gray-700 dark:text-slate-300">
        Người phụ thuộc
      </Label>
      <input
        id={id}
        type="number"
        min={0}
        max={20}
        value={value}
        onChange={(e) =>
          onChange(Math.max(0, parseInt(e.target.value, 10) || 0))
        }
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}
