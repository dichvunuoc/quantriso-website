'use client';

import { useMemo, useState } from 'react';
import CalculatorLayout from '../CalculatorLayout';
import MoneyInput from '../MoneyInput';
import RegionSelect from '../RegionSelect';
import ResultRow from '../ResultRow';
import { calcBhxh } from '@/lib/tax-calculator/bhxh';
import type { SalaryRegion } from '@/lib/tax-calculator/types';

export default function BhxhCalculator() {
  const [salary, setSalary] = useState(25_000_000);
  const [region, setRegion] = useState<SalaryRegion>(1);

  const result = useMemo(
    () => calcBhxh(salary, region),
    [salary, region]
  );

  return (
    <CalculatorLayout
      title="Tính BHXH"
      description="Mức đóng BHXH, BHYT, BHTN theo trần lương tối thiểu vùng."
      input={
        <>
          <MoneyInput
            id="bhxh-salary"
            label="Lương đóng BHXH"
            value={salary}
            onChange={setSalary}
          />
          <RegionSelect id="bhxh-region" value={region} onChange={setRegion} />
        </>
      }
      output={
        <>
          <ResultRow label="Trần đóng BHXH (20× LTT vùng)" value={result.regionCap} muted />
          <ResultRow label="Lương làm căn cứ đóng" value={result.bhxhBase} muted />
          <ResultRow label="BHXH người lao động (10,5%)" value={result.employeeBhxh} highlight />
          <ResultRow label="BHXH người sử dụng LĐ (21,5%)" value={result.employerBhxh} />
        </>
      }
    />
  );
}
