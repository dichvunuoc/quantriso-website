'use client';

import { Label } from '@/components/ui/label';
import { REGION_LABELS } from '@/lib/tax-calculator/constants';
import type { SalaryRegion } from '@/lib/tax-calculator/types';

interface RegionSelectProps {
  id: string;
  value: SalaryRegion;
  onChange: (value: SalaryRegion) => void;
}

export default function RegionSelect({
  id,
  value,
  onChange,
}: RegionSelectProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-gray-700 dark:text-slate-300">
        Vùng lương
      </Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as SalaryRegion)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {([1, 2, 3, 4] as SalaryRegion[]).map((region) => (
          <option key={region} value={region}>
            {REGION_LABELS[region]}
          </option>
        ))}
      </select>
    </div>
  );
}
