'use client';

import { useMemo, useState } from 'react';
import { Label } from '@/components/ui/label';
import { VAT_RATE_OPTIONS } from '@/lib/tax-calculator/constants';
import { calcVat } from '@/lib/tax-calculator/vat';
import CalculatorLayout from '../CalculatorLayout';
import MoneyInput from '../MoneyInput';
import ResultRow from '../ResultRow';

export interface VatCalculatorProps {
  variant?: 'vat' | 'invoice';
}

export default function VatCalculator({ variant = 'vat' }: VatCalculatorProps) {
  const [amount, setAmount] = useState(110_000_000);
  const [ratePercent, setRatePercent] = useState(10);
  const [includesVat, setIncludesVat] = useState(true);

  const result = useMemo(
    () => calcVat({ amount, ratePercent, includesVat }),
    [amount, ratePercent, includesVat]
  );

  const isInvoice = variant === 'invoice';

  return (
    <CalculatorLayout
      title={isInvoice ? 'Tính hóa đơn VAT' : 'Tính VAT'}
      description={
        isInvoice
          ? 'Tách giá trị hóa đơn trước và sau VAT.'
          : 'Tính giá trước/sau VAT và số tiền thuế.'
      }
      input={
        <>
          <MoneyInput
            id={`${variant}-amount`}
            label={isInvoice ? 'Giá trị hóa đơn' : 'Giá trị'}
            value={amount}
            onChange={setAmount}
          />
          <div className="space-y-2">
            <Label
              htmlFor={`${variant}-rate`}
              className="text-sm font-semibold text-gray-700 dark:text-slate-300"
            >
              Thuế suất VAT
            </Label>
            <select
              id={`${variant}-rate`}
              value={ratePercent}
              onChange={(e) => setRatePercent(Number(e.target.value))}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {VAT_RATE_OPTIONS.map((rate) => (
                <option key={rate} value={rate}>
                  {rate}%
                </option>
              ))}
            </select>
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={includesVat}
              onChange={(e) => setIncludesVat(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
            />
            <span className="text-sm text-gray-700 dark:text-slate-300">Đã gồm VAT?</span>
          </label>
        </>
      }
      output={
        <>
          <ResultRow label="Giá trước VAT" value={result.priceBeforeVat} />
          <ResultRow label="Tiền VAT" value={result.vatAmount} />
          <ResultRow label="Giá sau VAT" value={result.priceAfterVat} highlight />
        </>
      }
    />
  );
}
