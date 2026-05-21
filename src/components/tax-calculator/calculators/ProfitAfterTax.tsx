'use client';

import { useMemo, useState } from 'react';
import CalculatorLayout from '../CalculatorLayout';
import MoneyInput from '../MoneyInput';
import ResultRow from '../ResultRow';
import { calcProfitAfterTax } from '@/lib/tax-calculator/profit';

export default function ProfitAfterTaxCalculator() {
  const [revenue, setRevenue] = useState(0);
  const [totalCosts, setTotalCosts] = useState(0);

  const result = useMemo(
    () => calcProfitAfterTax({ revenue, totalCosts }),
    [revenue, totalCosts]
  );

  return (
    <CalculatorLayout
      title="Tính lợi nhuận sau thuế"
      description="Ước tính nhanh lợi nhuận sau thuế TNDN 20%."
      input={
        <>
          <MoneyInput
            id="profit-revenue"
            label="Doanh thu"
            value={revenue}
            onChange={setRevenue}
          />
          <MoneyInput
            id="profit-costs"
            label="Tổng chi phí"
            value={totalCosts}
            onChange={setTotalCosts}
          />
        </>
      }
      output={
        <>
          <ResultRow label="Lợi nhuận trước thuế" value={result.profitBeforeTax} />
          <ResultRow label="Thuế TNDN (20%)" value={result.cit} muted />
          <ResultRow
            label="Lợi nhuận sau thuế"
            value={result.profitAfterTax}
            highlight
          />
        </>
      }
    />
  );
}
