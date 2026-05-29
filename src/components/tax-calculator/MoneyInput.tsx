'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  formatMoneyInput,
  parseMoneyInput,
} from '@/lib/tax-calculator/format';

interface MoneyInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  hint?: string;
}

export default function MoneyInput({
  id,
  label,
  value,
  onChange,
  placeholder = '0',
  hint,
}: MoneyInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-gray-700 dark:text-slate-300">
        {label}
      </Label>
      <Input
        id={id}
        inputMode="numeric"
        value={value ? formatMoneyInput(value) : ''}
        onChange={(e) => onChange(parseMoneyInput(e.target.value))}
        placeholder={placeholder}
        className="text-base"
      />
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );
}
