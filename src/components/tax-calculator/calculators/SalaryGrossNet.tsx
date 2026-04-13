'use client';

import { useMemo, useState } from 'react';
import CalculatorLayout from '../CalculatorLayout';
import DependentsInput from '../DependentsInput';
import MoneyInput from '../MoneyInput';
import RegionSelect from '../RegionSelect';
import ResultRow from '../ResultRow';
import { grossToNet } from '@/lib/tax-calculator/salary';
import type { SalaryRegion } from '@/lib/tax-calculator/types';

export default function SalaryGrossNet() {
  const [gross, setGross] = useState(25_000_000);
  const [dependents, setDependents] = useState(1);
  const [region, setRegion] = useState<SalaryRegion>(1);

  const result = useMemo(
    () => grossToNet({ amount: gross, dependents, region }),
    [gross, dependents, region]
  );

  return (
    <CalculatorLayout
      title="Tính lương Gross → Net"
      description="Ước tính BHXH, thuế TNCN và lương thực nhận từ lương gross."
      input={
        <>
          <MoneyInput
            id="gross-salary"
            label="Lương gross"
            value={gross}
            onChange={setGross}
            placeholder="25.000.000"
          />
          <DependentsInput
            id="gross-dependents"
            value={dependents}
            onChange={setDependents}
          />
          <RegionSelect
            id="gross-region"
            value={region}
            onChange={setRegion}
          />
        </>
      }
      output={
        <>
          <ResultRow label="Lương đóng BHXH" value={result.bhxhBase} muted />
          <ResultRow label="BHXH (NLĐ 10,5%)" value={result.bhxh} />
          <ResultRow label="Giảm trừ gia cảnh" value={result.deductions} muted />
          <ResultRow label="Thu nhập tính thuế" value={result.taxableIncome} muted />
          <ResultRow label="Thuế TNCN" value={result.pit} />
          <ResultRow label="Lương thực nhận" value={result.net} highlight />
        </>
      }
    />
  );
}
