'use client';

import { useMemo, useState } from 'react';
import CalculatorLayout from '../CalculatorLayout';
import MoneyInput from '../MoneyInput';
import ResultRow from '../ResultRow';
import { calcCit } from '@/lib/tax-calculator/cit';

export default function CitCalculator() {
  const [revenue, setRevenue] = useState(0);
  const [validExpenses, setValidExpenses] = useState(0);
  const [invalidExpenses, setInvalidExpenses] = useState(0);

  const result = useMemo(
    () =>
      calcCit({
        revenue,
        validExpenses,
        invalidExpenses,
      }),
    [revenue, validExpenses, invalidExpenses]
  );

  return (
    <CalculatorLayout
      title="Tính thuế TNDN"
      description="Ước tính lợi nhuận chịu thuế và thuế TNDN 20%."
      input={
        <>
          <MoneyInput
            id="cit-revenue"
            label="Doanh thu"
            value={revenue}
            onChange={setRevenue}
          />
          <MoneyInput
            id="cit-valid"
            label="Chi phí hợp lệ"
            value={validExpenses}
            onChange={setValidExpenses}
          />
          <MoneyInput
            id="cit-invalid"
            label="Chi phí không hợp lệ"
            value={invalidExpenses}
            onChange={setInvalidExpenses}
            hint="Cộng lại vào lợi nhuận chịu thuế"
          />
        </>
      }
      output={
        <>
          <ResultRow
            label="Lợi nhuận chịu thuế"
            value={result.taxableProfit}
          />
          <ResultRow label="Thuế TNDN dự kiến (20%)" value={result.cit} highlight />
        </>
      }
    />
  );
}
